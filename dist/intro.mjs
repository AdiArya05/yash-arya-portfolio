import { experience, projectImages } from "./content.mjs";

function companyLink({ jsx, jsxs }, company, variant) {
  return jsxs("a", {
    className: `yash-company yash-company--${variant}${company.wordmark ? " yash-company--wordmark" : ""}`,
    href: company.href,
    children: [
      jsx("img", {
        src: company.logo,
        alt: company.wordmark ? company.name : "",
        width: company.wordmark ? 51 : 24,
        height: company.wordmark ? 20 : 24,
        decoding: "async"
      }),
      company.wordmark ? null : company.name
    ]
  }, company.name);
}

export function renderPortfolioIntro(jsxRuntime, profile) {
  const { jsx, jsxs } = jsxRuntime;
  const previous = profile.roles.previous.flatMap((company, index) => {
    const logo = companyLink(jsxRuntime, company, index % 2 ? "second" : "first");
    return index ? [jsx("span", { className: "yash-intro-and", children: "&" }, `separator-${index}`), logo] : [logo];
  });
  return jsxs("section", {
    className: "yash-hero",
    "aria-labelledby": "yash-title",
    children: [
      jsxs("aside", {
        className: "collecting-dots",
        children: [
          jsx("span", { className: "collecting-dots-label", children: profile.moniker }),
          jsx("span", {
            className: "collecting-dots-origin",
            "aria-hidden": true,
            children: experience.map(({ id }) => jsx("i", { "data-destination": id }, id))
          })
        ]
      }),
      jsxs("div", {
        className: "yash-hero-copy",
        children: [
          jsxs("header", {
            className: "yash-intro-heading",
            children: [
              jsx("span", {
                className: "yash-portrait",
                children: jsx("img", {
                  src: profile.portrait,
                  alt: "",
                  width: 53,
                  height: 53,
                  decoding: "async"
                })
              }),
              jsx("h1", { id: "yash-title", children: profile.name }),
              jsx("button", {
                className: "yash-seal",
                type: "button",
                "aria-label": "The story behind Collecting Dots",
                popovertarget: "yash-seal-note",
                children: jsx("img", { src: "/assets/yash-wax-seal.webp", alt: "", width: 84, height: 84, decoding: "async" })
              })
            ]
          }),
          jsxs("div", {
            className: "yash-intro-rows",
            children: [
              jsx("p", { className: "yash-intro-line yash-intro-text", children: profile.introduction }),
              jsxs("div", {
                className: "yash-intro-line yash-intro-role yash-intro-current",
                children: [
                  jsx("span", { className: "yash-intro-text", children: `${profile.roles.current.role} @` }),
                  companyLink(jsxRuntime, profile.roles.current, "current")
                ]
              }),
              jsxs("div", {
                className: "yash-intro-line yash-intro-role yash-intro-previous",
                children: [
                  jsx("span", { className: "yash-intro-text", children: "Prev. @" }),
                  ...previous
                ]
              })
            ]
          })
        ]
      }),
      jsxs("aside", {
        id: "yash-seal-note",
        className: "yash-seal-note",
        popover: "auto",
        role: "dialog",
        "aria-labelledby": "yash-seal-note-title",
        children: [
          jsx("h2", { id: "yash-seal-note-title", children: profile.moniker }),
          jsx("p", { children: "I grew up in Singapore and moved to Vancouver to study at UBC. I build AI agents for the revenue team at Klue." }),
          jsx("button", { type: "button", popovertarget: "yash-seal-note", popovertargetaction: "hide", children: "Close" })
        ]
      })
    ]
  });
}

export function renderTimelineCase({ jsx, jsxs }, study, navigate, dot) {
  const external = !study.to.startsWith("/");
  const anchor = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : { onClick: navigate(study.to) };
  const preview = projectImages.get(study.to);
  const thumbnail = preview
    ? jsx("span", {
        className: "cs-shot",
        children: jsx("img", { src: preview, alt: "", draggable: false, loading: "lazy", decoding: "async" })
      })
    : null;
  return jsx("li", {
    className: "tl-case",
    children: jsxs("a", {
      ...anchor,
      className: "case",
      href: study.to,
      "data-project-image": preview,
      children: [
        dot,
        jsx("span", { className: "case-shots", "aria-hidden": true, children: thumbnail }),
        jsxs("span", {
          className: "case-text",
          children: [
            jsx("span", { className: "case-title", children: study.title }),
            jsx("span", { className: "case-desc", children: study.desc })
          ]
        })
      ]
    })
  });
}

export function renderCaseSource({ jsx }, section) {
  return jsx("div", {
    className: "yash-source-section",
    children: jsx("a", {
      href: section.href,
      target: "_blank",
      rel: "noopener noreferrer",
      children: section.title
    })
  });
}

export function renderTimelineMarker({ jsx, jsxs }, variant, ref) {
  const className = variant === "arrival" ? "arrival-dot" : `tl-dot tl-dot-${variant}`;
  if (variant === "case") return jsx("span", { className, "aria-hidden": true });

  return jsx("span", {
    className,
    ref,
    "aria-hidden": true,
    children: jsxs("svg", {
      className: "timeline-marker",
      viewBox: "0 0 16 16",
      children: [
        jsx("circle", { className: "timeline-marker-ring", cx: 8, cy: 8, r: 5.8 }),
        jsx("circle", { className: "timeline-marker-core", cx: 8, cy: 8, r: 2.55 })
      ]
    })
  });
}

export function renderArrivalPhotos({ jsx }, items) {
  return jsx("div", {
    className: "outro-gallery",
    children: jsx("div", {
      className: "arrival-filmstrip",
      children: items.map(item => jsx("button", {
        type: "button",
        className: "arrival-thumb",
        "aria-label": item.caption,
        "aria-pressed": false,
        "data-photo-image": item.src,
        children: jsx("img", { src: item.src, alt: "", width: 110, height: 92, loading: "lazy", decoding: "async" })
      }, item.src))
    })
  });
}
