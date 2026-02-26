const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectPath = path.join(__dirname);
const nodeModulesPath = path.join(projectPath, 'node_modules');

function deleteInstallation() {
    try {
        console.log("Deleting existing installation...");

        if (fs.existsSync(nodeModulesPath)) {
            fs.rmSync(nodeModulesPath, { recursive: true, force: true });
            console.log("node_modules deleted successfully.");
        }

        if (fs.existsSync('package-lock.json')) {
            fs.unlinkSync('package-lock.json');
            console.log("package-lock.json deleted.");
        }

        console.log("Old installation removed successfully.\n");
    } catch (error) {
        console.error("Error deleting installation:", error.message);
        process.exit(1);
    }
}

function reinstallProject() {
    try {
        console.log("Reinstalling project dependencies...");
        execSync('npm install', { stdio: 'inherit' });
        console.log("\nProject reinstalled successfully.");
    } catch (error) {
        console.error("Installation failed:", error.message);
        process.exit(1);
    }
}

function run() {
    deleteInstallation();
    reinstallProject();
}

run();
