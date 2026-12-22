# Justin Park site (starter)

Two pages that share one stylesheet:

| File | What it is |
| --- | --- |
| `index.html` | Work page (light). Link this on your resume. |
| `play.html` | Play page (dark). Link this in your socials. |
| `css/style.css` | All colors and layout for both pages |
| `js/main.js` | Builds the food list and map |
| `data/food.js` | Your restaurant rankings (edit this) |

The Work / Play switch at the top right is just two normal links, one to each page.

## 1. Preview it on your computer

1. Install VS Code (code.visualstudio.com).
2. Unzip this folder, then in VS Code choose File > Open Folder and pick it.
3. Open `index.html` in your browser (double-click it). It works without a server.

## 2. Put it on GitHub (web-only method, no commands)

1. Sign in at github.com and click the + at the top right, then New repository.
2. Name it `justinpark-site` (any name works). Keep it Public. Click Create repository.
3. On the new repository page, click "uploading an existing file".
4. Drag in everything inside the unzipped folder: `index.html`, `play.html`, and the `css`, `js` and `data` folders. Keep the folder structure.
5. Click Commit changes.

## 3. Turn on the free GitHub Pages site

1. In the repository, open Settings > Pages.
2. Under "Build and deployment", set Source to "Deploy from a branch".
3. Pick the `main` branch and the `/ (root)` folder, then Save.
4. Wait a minute or two. The page shows your link, usually `https://YOURUSERNAME.github.io/justinpark-site/`.

## 4. Or deploy on Vercel (optional, same repository)

1. Sign up at vercel.com with your GitHub account (free Hobby plan).
2. Click Add New > Project, pick `justinpark-site`, then Deploy. No settings need to change.
3. Every change you commit to GitHub updates the site automatically.

## 5. Make your first edits

- Search for the yellow notes. In the code they look like `<span class="todo">Add: ...</span>`. Replace the whole span with your real text.
- Add your email, LinkedIn and resume link in the Contact section of `index.html`.
- Add real restaurants in `data/food.js`.
- Change colors at the top of `css/style.css`.
- To edit a file on GitHub, open it and click the pencil icon, then Commit changes.

## Things to know

- Never put passwords, API keys or private info in these files. The repository is public.
- Use team colors only. Do not add NBA or NFL logos or official artwork.
- Add your own photos in a new `images` folder and show them with `<img src="images/photo.jpg" alt="describe it">`.

## Learning path

1. HTML: the structure in `index.html` (headings, paragraphs, lists, links).
2. CSS: change a color or size in `style.css` and watch what changes.
3. JavaScript: read `js/main.js` top to bottom. It sorts the food list, adds pins to the map, and makes rows clickable.
4. Git: once you are comfortable, move from uploading in the browser to using Git commands.
