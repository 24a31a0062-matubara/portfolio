document.addEventListener("DOMContentLoaded", () => {

    const items = document.querySelectorAll(".development-item");

    items.forEach((item, index) => {

        const heading = item.querySelector("h3");

        if (!heading) return;

        // 開閉ボタンを作成
        const button = document.createElement("button");

        button.type = "button";
        button.className = "accordion-button";
        button.setAttribute("aria-expanded", "false");

        // タイトルを作成
        const title = document.createElement("span");

        title.textContent = heading.textContent;

        // 開閉アイコンを作成
        const icon = document.createElement("span");

        icon.textContent = "＋";
        icon.setAttribute("aria-hidden", "true");

        button.appendChild(title);
        button.appendChild(icon);

        // 詳細部分を作成
        const content = document.createElement("div");

        content.className = "accordion-content";
        content.id = `development-content-${index}`;
        content.hidden = true;

        button.setAttribute("aria-controls", content.id);

        // 既存の内容を詳細部分へ移動
        Array.from(item.childNodes).forEach(node => {

            if (node !== heading) {
                content.appendChild(node);
            }

        });

        // 見出しにボタンを配置
        heading.textContent = "";
        heading.appendChild(button);

        item.appendChild(content);

        // 見出しの余白を調整
        heading.style.marginBottom = "0";
        heading.style.paddingBottom = "0";
        heading.style.borderBottom = "none";

        // ボタンのデザイン
        Object.assign(button.style, {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            width: "100%",
            padding: "5px 0",
            background: "transparent",
            border: "none",
            color: "inherit",
            font: "inherit",
            textAlign: "left",
            cursor: "pointer"
        });

        // 詳細部分のデザイン
        Object.assign(content.style, {
            marginTop: "25px",
            paddingTop: "20px",
            borderTop: "1px solid #dddddd"
        });

        // 開閉処理
        button.addEventListener("click", () => {

            const isOpen =
                button.getAttribute("aria-expanded") === "true";

            button.setAttribute("aria-expanded", String(!isOpen));

            content.hidden = isOpen;

            icon.textContent = isOpen ? "＋" : "−";

        });

    });

});