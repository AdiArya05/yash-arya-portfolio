import {
  CaseStudy,
  Portfolio,
  createRoot,
  findCaseStudy,
  jsx,
  useEffect,
  useRoute
} from "./assets/portfolio-runtime.mjs";
import { profile, social } from "./content.mjs";
import { attachProjectPreviews } from "./project-previews.mjs";
import { attachCollectingDots } from "./collecting-dots.mjs";

function ContactDock() {
  return jsx("footer", {
    className: "contact-footer",
    children: jsx("nav", {
      className: "contact-dock",
      "aria-label": "Contact Yash",
      children: social.map(({ label, href, icon }) =>
        jsx("a", {
          className: "contact-link",
          href,
          "aria-label": label,
          ...(href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
          children: [
            jsx("span", {
              className: "contact-icon",
              "aria-hidden": true,
              children: icon
                ? jsx("img", { src: icon, alt: "", width: 21, height: 21, decoding: "async" })
                : jsx("span", { className: "contact-calendar", children: "Cal" })
            }, "icon"),
            jsx("span", { className: "contact-label", "aria-hidden": true, children: label }, "label")
          ]
        }, label)
      )
    })
  });
}

function App() {
  const path = useRoute();
  const study = findCaseStudy(path);

  useEffect(() => {
    if (path !== "/" && !study) window.history.replaceState(null, "", "/");
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
    document.title = study ? `${study.title} — ${profile.name}` : profile.name;
  }, [path, study]);

  useEffect(() => {
    if (study) return;
    const detachPreviews = attachProjectPreviews();
    const detachDots = attachCollectingDots();
    return () => {
      detachPreviews?.();
      detachDots?.();
    };
  }, [study]);

  return study
    ? jsx(CaseStudy, { study }, study.slug)
    : jsx(Portfolio, {
      footer: [
        jsx(ContactDock, {}, "contacts"),
        jsx("div", {
          className: "project-peek",
          "aria-hidden": true,
          children: ["first", "second"].map(key => jsx("div", {
            className: "preview-frame",
            children: [
              jsx("img", { alt: "", decoding: "async" }, "image"),
              jsx("span", { className: "preview-caption", hidden: true }, "caption")
            ]
          }, key))
        }, "preview")
      ]
    });
}

createRoot(document.getElementById("root")).render(jsx(App, {}));
