import Rating from "@mui/material/Rating"
import Box from "@mui/material/Box"
import StarIcon from "@mui/icons-material/Star"
import { useState } from "react"

const labels: { [index: string]: string } = {
  0.5: "Trash",
  1: "Toxic",
  1.5: "Atrocity",
  2: "Yikes",
  2.5: "Basic",
  3: "Ight",
  3.5: "Valid",
  4: "Fire",
  4.5: "Bussin",
  5: "Goated",
}

function getLabelText(value: number) {
  return `${value} Star${value !== 1 ? "s" : ""}, ${labels[value]}`
}

export default function MealRating() {
  const [value, setValue] = useState<number | null>(4.5)
  const [hover, setHover] = useState(-1)

  return (
    <Box sx={{ width: 200, display: "flex", alignItems: "center" }}>
      <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          setValue(newValue)
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover)
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      {value !== null && (
        <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
      )}
    </Box>
  )
}
