document.addEventListener("DOMContentLoaded", () => {
  const container = document.createElement("section");

  container.id = "media-manager";
  container.innerHTML = 
    <h2>مدیریت رسانه‌ها</h2>

    <p>فایل موردنظرت را انتخاب کن:</p>

    <input type="file" id="media-input" multiple>

    <button id="media-upload">ذخیره فایل‌ها</button>

    <div id="media-list"></div>
  ;

  document.body.appendChild(container);

  const input = document.getElementById("media-input");
  const upload = document.getElementById("media-upload");
  const list = document.getElementById("media-list");

  upload.addEventListener("click", async () => {
    if (!input.files.length) {
      alert("ابتدا یک فایل انتخاب کن.");
      return;
    }

    for (const file of input.files) {
      try {
        await window.LMMedia.addFile(file);
      } catch (error) {
        alert("ذخیره فایل ناموفق بود: " + file.name);
      }
    }

    input.value = "";
    await showFiles();
  });

  async function showFiles() {
    const files = await window.LMMedia.getFiles();

    list.innerHTML = "";

    files.forEach(file => {
      const item = document.createElement("div");

      const name = document.createElement("span");
      name.textContent = file.name;

      const button = document.createElement("button");
      button.textContent = "دانلود";

      button.addEventListener("click", () => {
        window.LMMedia.downloadFile(file.id);
      });

      item.appendChild(name);
      item.appendChild(button);
      list.appendChild(item);
    });
  }

  showFiles();
});
