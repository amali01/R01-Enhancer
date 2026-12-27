(function () {
    // The site only redraws its graph when the view changes, so flip to the other view and back.
    // Returns false when the "Switch view" control is not on the page.
    function redrawGraph() {
        const label = [...document.querySelectorAll('div')].find(el => !el.children.length && el.textContent.trim() === 'Switch view:');
        const [circular, linear] = label?.parentElement.querySelectorAll('button') ?? [];
        if (!linear) return false;

        const [current, other] = document.getElementById('circular-graph') ? [circular, linear] : [linear, circular];
        other.click();
        setTimeout(() => current.click(), 100); // let the site render the other view first
        return true;
    }

    function directUpdateDb() {
        try {
            if (typeof db === 'undefined' || !db?.object?.children) {
                r01e.toast("Projects are not loaded yet. Open the graph and try again.", '#f39c12');
                return;
            }

            let unlocked = 0;
            for (const child of Object.values(db.object.children)) {
                const status = child.attrs?.status;
                if (status !== "blocked" && status !== "available") continue;
                child.attrs = { ...child.attrs, status: "available", hasStarted: true, inScope: true };
                if (status === "blocked") unlocked++;
            }

            if (db.object.attrs) {
                db.object.attrs.start = 0;
            }

            if (!unlocked) {
                r01e.toast("No locked projects found.", '#3498db');
                return;
            }
            const hint = redrawGraph() ? "" : " Switch the graph view to see them.";
            r01e.success('open-all', `Unlocked ${unlocked} projects.${hint} Refreshing the page locks them again.`);
        } catch (error) {
            console.error("OpenAllObjects: Error during update:", error);
            r01e.toast("Error unlocking projects: " + error.message, '#e74c3c');
        }
    }

    r01e.addButton({ id: 'reboot-enhancer-openall-btn', icon: '🚪', title: 'Open All Projects', bottom: '20px', color: '#4CAF50', onClick: directUpdateDb });
})();
