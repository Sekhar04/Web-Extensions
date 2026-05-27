const sidebarBtn =
  document.getElementById("sidebarBtn");

sidebarBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.scripting.executeScript({

    target: {
      tabId: tab.id
    },

    func: () => {

      // PREVENT MULTIPLE SIDEBARS
      if (document.getElementById("my-extension-sidebar")) {
        return;
      }

      // CREATE SIDEBAR
      const sidebar = document.createElement("div");

      sidebar.id = "my-extension-sidebar";

      sidebar.innerHTML = `
        <h2>My Sidebar</h2>
        <p>Hello from extension !</p>

        <button id="closeSidebarBtn">
          Close
        </button>
      `;

      // STYLE SIDEBAR
      sidebar.style.position = "fixed";

      sidebar.style.top = "0";

      sidebar.style.right = "0";

      sidebar.style.width = "300px";

      sidebar.style.height = "100vh";

      sidebar.style.backgroundColor = "#222";

      sidebar.style.color = "white";

      sidebar.style.padding = "20px";

      sidebar.style.zIndex = "999999";

      sidebar.style.boxShadow =
        "-2px 0 10px rgba(0,0,0,0.3)";

      sidebar.style.fontFamily = "Arial";

      // ADD TO PAGE
      document.body.appendChild(sidebar);

      // CLOSE BUTTON
      document
        .getElementById("closeSidebarBtn")
        .addEventListener("click", () => {

          sidebar.remove();

        });

    }

  });

});