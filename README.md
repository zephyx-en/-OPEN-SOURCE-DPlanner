# DPlanner

A simple daily planner that runs in your browser. Make a list for the day, look ahead on the calendar and check
things off as you go. No account needed. A Doufus Studios project.

## Features

- Add tasks to any date, sorted into Personal, Work or Study
- Month calendar that marks the days with planned tasks
- Optional due times, with a browser notification when a task is due
- Tasks are saved in your browser
- Download the source from inside the app

## Run it

DPlanner is plain HTML, CSS and JavaScript, so there is nothing to build.

```sh
git clone https://github.com/zephyx-en/-OPEN-SOURCE-DPlanner.git DPlanner
cd DPlanner/45car74sv
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Good to know

- Reminders need notification permission, and the planner has to stay open.
- Tasks are stored only in this browser. Clearing site data removes them, and anyone using the same browser
  profile can see them, so don't store sensitive information.

## Contact

Problems or suggestions: doufusstudios.support@gmail.com

## License

GNU General Public License v3.0. See [LICENSE](LICENSE).
