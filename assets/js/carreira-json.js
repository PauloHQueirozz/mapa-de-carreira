"use strict";

const byId = id => document.getElementById(id);
const node = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (typeof text === "string") element.textContent = text;
  return element;
};
const safeLink = value => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
};
function externalLink(label, url, className) {
  const address = safeLink(url);
  if (!address) return null;
  const link = node("a", className, label);
  link.href = address;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  const arrow = node("span", "", " ↗");
  arrow.setAttribute("aria-hidden", "true");
  link.append(arrow);
  return link;
}
function tags(items, className = "tags") {
  const list = node("ul", className);
  for (const item of items) list.append(node("li", "", item));
  return list;
}
function showProject(project) {
  const card = node("article", "project");
  const top = node("div", "project-top");
  top.append(node("span", "project-category", project.category), node("span", "project-status", project.status));
  card.append(top, node("h3", "", project.title), node("p", "project-description", project.description), tags(project.technologies));
  const link = externalLink("Ver repositório", project.url, "text-link project-link");
  if (link) {
    link.setAttribute("aria-label", "Ver repositório de " + project.title);
    card.append(link);
  }
  return card;
}
function timelineEntry(item) {
  const entry = node("article", "timeline-item");
  entry.append(node("p", "entry-meta", item.meta), node("h4", "", item.title), node("p", "entry-desc", item.description));
  return entry;
}
function roadmapEntry(item) {
  const entry = node("div", "roadmap-item");
  entry.append(node("strong", "", item.title), node("p", "", item.description));
  return entry;
}
function skillGroup(group) {
  const card = node("article", "skill-card");
  card.append(node("h3", "", group.category), node("p", "", group.description), tags(group.skills));
  return card;
}
function render(data) {
  byId("profile-headline").textContent = data.profile.headline;
  byId("profile-summary").textContent = data.profile.summary;
  if (data.profile.name) {
    const words = data.profile.name.split(" ");
    const last = words.pop();
    const heading = byId("profile-name");
    heading.replaceChildren(document.createTextNode(words.join(" ")), document.createElement("br"), document.createTextNode(last), node("span", "", "."));
  }
  byId("interest-list").replaceChildren(...data.profile.interests.map(value => node("li", "", value)));
  byId("project-grid").replaceChildren(...data.projects.map(showProject));
  byId("experience-list").replaceChildren(...data.experience.map(timelineEntry));
  byId("education-list").replaceChildren(...data.education.map(timelineEntry));
  byId("roadmap").replaceChildren(...data.roadmap.map(roadmapEntry));
  byId("skill-groups").replaceChildren(...data.skillGroups.map(skillGroup));
  byId("other-skills").replaceChildren(...data.otherSkills.map(value => node("li", "", value)));
  byId("language-list").replaceChildren(...(data.languages || []).map(value => node("li", "", value)));
  const contacts = data.profile.contacts.map((contact, index) => externalLink(contact.name, contact.url, index === 0 ? "button primary" : "button secondary")).filter(Boolean);
  if (contacts.length) byId("contact-list").replaceChildren(...contacts);
}
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("assets/data/carreira.json");
    if (!response.ok) throw new Error("Não foi possível carregar o arquivo de dados.");
    render(await response.json());
  } catch (error) {
    byId("data-error").hidden = false;
    console.error("Erro ao carregar o portfólio:", error);
  }
});
