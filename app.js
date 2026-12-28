const $ = (s) => document.querySelector(s);
const nav = $("#nav");
$("#menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const answerFields = [...document.querySelectorAll("[data-key]")];
const ideasBox = $("#ideas");
const loadAnswers = () => {
  answerFields.forEach(field => field.value = localStorage.getItem("entre-nos-" + field.dataset.key) || "");
};
loadAnswers();

$("#saveAnswers").addEventListener("click", () => {
  answerFields.forEach(field => localStorage.setItem("entre-nos-" + field.dataset.key, field.value));
  $("#saveStatus").textContent = "Respostas guardadas neste aparelho. ♡";
});
$("#exportAnswers").addEventListener("click", () => {
  const content = answerFields.map((f, i) => `Pergunta ${i+1}\n${f.value || "(sem resposta)"}`).join("\n\n");
  const blob = new Blob([content], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "minhas-respostas-entre-nos.txt"; a.click();
  URL.revokeObjectURL(url);
});

function renderIdeas(){
  const ideas = JSON.parse(localStorage.getItem("entre-nos-ideas") || "[]");
  ideasBox.innerHTML = "";
  ideas.slice().reverse().forEach(item => {
    const article = document.createElement("article"); article.className = "idea";
    const title = document.createElement("strong"); title.textContent = item.title;
    const details = document.createElement("p"); details.textContent = item.details;
    article.append(title, details);
    if(item.link){const link=document.createElement("a");link.href=item.link;link.target="_blank";link.rel="noopener noreferrer";link.textContent=item.link;article.append(link);}
    ideasBox.append(article);
  });
}
renderIdeas();
$("#ideaForm").addEventListener("submit", e => {
  e.preventDefault();
  const title=$("#ideaTitle").value.trim(), link=$("#ideaLink").value.trim(), details=$("#ideaDetails").value.trim();
  if(!title) return;
  const ideas=JSON.parse(localStorage.getItem("entre-nos-ideas")||"[]");
  ideas.push({title,link,details,createdAt:new Date().toISOString()});
  localStorage.setItem("entre-nos-ideas",JSON.stringify(ideas));
  e.target.reset(); renderIdeas();
});
