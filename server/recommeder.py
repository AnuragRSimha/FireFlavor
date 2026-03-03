import json
import random
import numpy as np
import pandas as pd

EMBEDDINGS_CSV = 'dishes_with_embeddings.csv'
DISHES_CSV     = 'dishes_dataset.csv'

# ── Cell 3: Recommender class ─────────────────────────────────────────────────
class DishRecommender:
    """
    Vector-space dish recommender with like/dislike feedback.

    taste_profile
        A running sum of unit vectors for liked dishes minus a soft penalty
        for disliked dishes.  Starts at zero → first pick is random.

    exploration_bias  (float in [0, 1])
        0 → pick the dish whose vector is closest to taste_profile  (exploit)
        1 → pick the dish farthest from all already-seen dishes     (explore)
        Values between 0 and 1 blend both objectives.
    """

    def __init__(self, dish_unit_vecs, seen=None, liked=None, disliked=None, exploration_bias: float = 0.3):
        if liked is None:
            liked = []
        if seen is None:
            seen = set()
        if disliked is None:
            disliked = []

        self.all_dishes = list(dish_unit_vecs.keys())
        self.dish_unit_vecs = dish_unit_vecs
        self.taste_profile    = np.zeros(len(next(iter(dish_unit_vecs.values()))), dtype=np.float32)
        self.exploration_bias = float(np.clip(exploration_bias, 0.0, 1.0))
        self.seen:     set  = set()   # liked + disliked – never shown again
        self.liked:    list = []
        self.disliked: list = []

    # ── Internal scoring ─────────────────────────────────────────────────────
    def _score(self, name: str) -> float:
        """Higher is better. Blends exploitation (taste similarity) + exploration (novelty)."""
        vec = self.dish_unit_vecs[name]

        # --- Exploitation: cosine similarity to taste profile ----------------
        profile_norm = np.linalg.norm(self.taste_profile)
        if profile_norm > 0:
            profile_unit = self.taste_profile / profile_norm
            cos_sim  = float(np.dot(vec, profile_unit))   # in [-1, 1]
            exploit  = (cos_sim + 1.0) / 2.0              # rescale to [0, 1]
        else:
            exploit = 0.5  # neutral before any feedback

        # --- Exploration: average distance from seen dish vectors -------------
        if self.seen:
            seen_vecs  = np.stack([self.dish_unit_vecs[s] for s in self.seen
                                   if s in self.dish_unit_vecs])
            avg_cos    = float(seen_vecs.dot(vec).mean())  # mean cosine sim to seen
            novelty    = (1.0 - (avg_cos + 1.0) / 2.0)    # invert → high = far from seen
        else:
            novelty = 0.5

        return (1.0 - self.exploration_bias) * exploit + self.exploration_bias * novelty

    # ── Suggest next dish ────────────────────────────────────────────────────
    def suggest(self):
        """Return the best next dish name, or None if every dish has been seen."""
        candidates = [d for d in self.all_dishes if d not in self.seen]
        if not candidates:
            return None
        # First suggestion is random (no profile yet)
        if np.linalg.norm(self.taste_profile) == 0:
            return random.choice(candidates)
        scores = {d: self._score(d) for d in candidates}
        return max(scores, key=scores.__getitem__)

    # ── Record feedback ──────────────────────────────────────────────────────
    def like(self, name: str) -> None:
        """Like a dish: pull taste profile toward its vector."""
        self.liked.append(name)
        self.seen.add(name)
        self.taste_profile = self.taste_profile + self.dish_unit_vecs[name]

    def dislike(self, name: str) -> None:
        """Dislike a dish: push taste profile away from its vector."""
        self.disliked.append(name)
        self.seen.add(name)
        self.taste_profile = self.taste_profile - 0.5 * self.dish_unit_vecs[name]


class Recomender():
    def __init__(self):
        emb_df = pd.read_csv(EMBEDDINGS_CSV)
        emb_df['embedding'] = emb_df['embedding'].apply(json.loads)

        self._dish_unit_vecs: dict = {
            row['dish']: self._normalise(np.array(row['embedding'], dtype=np.float32))
            for _, row in emb_df.iterrows()
        }
        self._recommender = DishRecommender(self._dish_unit_vecs)

    def suggest(self, liked: list[str], disliked: list[str]) -> str | None:
        """
        Suggest a dish based on liked and disliked dishes.
        The dataset is loaded once during initialization.
        """
        self._recommender.seen.clear()
        self._recommender.liked.clear()
        self._recommender.disliked.clear()
        self._recommender.taste_profile = np.zeros(
            len(next(iter(self._dish_unit_vecs.values()))), dtype=np.float32
        )

        for name in liked:
            if name in self._dish_unit_vecs:
                self._recommender.like(name)
        for name in disliked:
            if name in self._dish_unit_vecs:
                self._recommender.dislike(name)

        return self._recommender.suggest()

    def _normalise(self, v: np.ndarray) -> np.ndarray:
        norm = np.linalg.norm(v)
        return v / norm if norm > 0 else v



