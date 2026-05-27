const openSidebarBtn =
  document.getElementById("openSidebarBtn");

openSidebarBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });


  // INSERT CSS
  await chrome.scripting.insertCSS({

    target: {
      tabId: tab.id
    },

    files: ["sidebar.css"]

  });


  // INSERT SIDEBAR HTML
  chrome.scripting.executeScript({

    target: {
      tabId: tab.id
    },

    func: () => {

      // PREVENT DUPLICATE
      if (
        document.getElementById(
          "my-clean-sidebar"
        )
      ) {
        return;
      }

      // CREATE SIDEBAR
      const sidebar =
        document.createElement("div");

      sidebar.id = "my-clean-sidebar";

      sidebar.innerHTML = `
        <h2>Extension Sidebar</h2>

        <p>
          This sidebar uses external CSS 
        </p>

        <button id="closeSidebarBtn">
          Close Sidebar
        </button>
      `;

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