"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className="faq-item" key={item.q}>
            <button
              className="faq-q"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              {item.q}
              <Icon
                name="chevron"
                size={18}
                style={{
                  transform: isOpen ? "rotate(180deg)" : "none",
                  transition: "transform 0.25s ease",
                  color: "var(--muted)",
                  flex: "0 0 auto",
                }}
              />
            </button>
            {isOpen && <div className="faq-a">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
