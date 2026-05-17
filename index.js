const getActivities = async (username) => {
  try {
    const activity = await fetch(
      `https://api.github.com/users/${username}/events`,
    );
    if (!activity.ok) {
      if (activity.status === 404) {
        throw new Error("User not found. Please check the username");
      } else {
        throw new Error(`Error fetching data ${activity.status}`);
      }
    }
    const parsedActivity = await activity.json();
    // console.log(parsedActivity);
    displayActivity(parsedActivity);
  } catch (error) {
    console.log(error.message);
  }
};

const displayActivity = (activities) => {
  if (activities.length === 0) {
    console.log("No activities to display...");
    process.exit(0);
  }
  let action;
  activities.forEach((activity) => {
    switch (activity.type) {
      case "CreateEvent":
        action = `Created repo ${activity.repo.name.split("/")[1]}... `;
        break;
      case "PushEvent":
        action = `Pushed in repo ${activity.repo.name.split("/")[1]}... `;
        break;
      case "IssuesEvent":
        action = `Issues in ${activity.repo.name.split("/")[1]}`;
        break;
      case "WatchEvent":
        action = `Starred ${activity.repo.name.split("/")[1]}`;
        break;
      case "ForkEvent":
        action = `Forked ${activity.repo.name.split("/")[1]}`;
        break;
      default:
        break;
    }
    console.log(`action: ${action}`);
  });
};

const getUsername = () => {
  const username = process.argv[2];
  if (!username) {
    console.log(
      "Enter username of github account to get activity of that particular user!!",
    );
    process.exit(1);
  }
  getActivities(username);
};

getUsername();
