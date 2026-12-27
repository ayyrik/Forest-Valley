# Forest Valley (Windows launcher)

## First release
1. Create a free GitHub account and install GitHub Desktop.
2. In GitHub Desktop, make a new repository and copy everything in this folder into it, including `.github`.
3. Publish it as a **public** repository on the `main` branch.
4. Open the repository on github.com, go to **Actions** and wait for "Release" to turn green.
5. Under **Releases**, download `ForestValley-Setup-1.0.0.exe`. Share that link with players.

## Sending an update
1. Change the game in `game/index.html`.
2. Raise `"version"` in `package.json` (1.0.0 to 1.0.1). Without this, players get no update.
3. Commit and push. GitHub builds and publishes the new release.

Players see the update the next time they open the launcher, then press **Restart to update**.

## Notes
- Windows may show "Windows protected your PC" because the app is not code-signed: More info, Run anyway.
- A public repository makes your code, sounds and voices visible to everyone. Only include things you may share.
