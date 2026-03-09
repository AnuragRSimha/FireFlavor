# CS 530 Group Project
Name: Fire Flavor \
Teammates: Anurag R Simha, Joseph Lucas, Shantanu Vidwans \
Technologies used: \
&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;Frontend: ReactJS + Redux + MaterialUI \
&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;Backend: Flask + Flask-SQLAlchemy \
&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;Database: SQLite3

# Initial setup
1. Run the command, ```git clone https://gitlab.com/josephlucas/cs530-meal-project.git```
2. Make sure you have npm installed. If you don’t you can download it here: https://nodejs.org/en
3. Cd into the cloned directory with ```cd cs530-meal-project```.
4. Cd into the fire-flavor-ui directory
5. Run ```npm install```
6. Allow the command to complete, and then run ```npm ci```
7. Wait until it completes, and finally run the command, ```npm run dev```.

# Login/Register an account
1. After running the app with ```npm run dev```, click on the link, localhost:5173/~ars589/login that is displayed on your terminal. You should be brought to the login screen.
2. A button on the bottom will allow you to switch between logging into an existing account & creating a new one
3. From the login page, click “Don’t have an account?”
4. Create a new account with these credentials: \
    First Name = Test \
    Last Name = User \
    Email = test@email.com \
    Password = anything
5. Click Continue

**Note:** Logging into the application is essential to perform the subsequent tasks.

# Liking/disliking a meal
1. After logging in you should be presented with a random meal with buttons at the bottom.
2. Click the “Like” button to save a meal
3. Click the “Dislike” button to discard a meal from being seen

# Edit Food preferences/Allergies
1. After logging in, in the top right of the navigation bar, there is a profile icon, click the profile icon
2. Click on “Test’s Profile”
3. Within “Food Preferences”, click Edit
4. In the Favorite Foods textbox, type: Pizza, Sushi (the entry should be comma delimited).
5. In the Allergies textbox, type: Almonds
6. Click the “Save” button

# Cook a meal
1. After logging in, ensure that you have clicked “Like” on a meal at least once from the home page
2. Click the profile icon in the navbar
3. Click on “Saved Meals”
4. Click on a meal
5. In the Recipe stepper, Click on Continue in the recipe stepper to cycle through each of the steps