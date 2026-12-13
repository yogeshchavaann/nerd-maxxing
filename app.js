(() => {
  const topics = window.NERD_TOPICS || [];
  const categories = [
    ["All","Every idea in the collection"],
    ["The Human Condition","Psychology, behaviour & the mind"],
    ["Forgotten History","Events, people & forgotten chapters"],
    ["Philosophy & Existentialism","Meaning, identity & impossible questions"],
    ["Power & Manipulation","Institutions, influence & incentives"],
    ["The Unexplained","Mysteries, science & unanswered questions"],
    ["Forbidden Knowledge","Ethical failures & uncomfortable truths"]
  ];
  const categoryOverrides = {
    "mkultra":"Forbidden Knowledge","tuskegee-study":"Forbidden Knowledge",
    "stanford-prison-experiment-revisited":"Forbidden Knowledge","monster-study":"Forbidden Knowledge",
    "unit-731":"Forbidden Knowledge","guatemala-experiments":"Forbidden Knowledge",
    "henrietta-lacks-case":"Forbidden Knowledge","human-radiation-experiments":"Forbidden Knowledge",
    "dark-side-intelligence-testing":"Forbidden Knowledge","replication-crisis":"Forbidden Knowledge",
    "manufacturing-consent":"Power & Manipulation","manufacturing-enemies":"Power & Manipulation",
    "panopticon":"Power & Manipulation","cobra-effect":"Power & Manipulation",
    "thucydides-trap":"Power & Manipulation","goodharts-law":"Power & Manipulation",
    "overton-window":"Power & Manipulation","streisand-effect":"Power & Manipulation",
    "dictators-handbook":"Power & Manipulation","iron-law-of-oligarchy":"Power & Manipulation",
    "prison-industrial-complex":"Power & Manipulation","regulatory-capture":"Power & Manipulation",
    "principal-agent-problem":"Power & Manipulation","information-asymmetry":"Power & Manipulation",
    "spiral-of-silence":"Power & Manipulation","placebo-effect":"The Human Condition",
    "placebo-mystery-consciousness":"The Human Condition","feynman-technique":"The Human Condition",
    "correlation-causation":"The Human Condition","illusion-of-transparency":"The Human Condition",
    "simpsons-paradox":"Philosophy & Existentialism","lindy-effect":"Philosophy & Existentialism",
    "overview-effect":"The Unexplained","pale-blue-dot":"The Unexplained",
    "special-relativity":"The Unexplained","black-hole":"The Unexplained"
  };
  const legacyCategoryMap = {
    "Psychology":"The Human Condition","History":"Forgotten History",
    "Philosophy":"Philosophy & Existentialism","Economics":"Power & Manipulation",
    "Geopolitics":"Power & Manipulation","Technology":"Power & Manipulation",
    "Intellectual":"Philosophy & Existentialism","Science":"The Unexplained",
    "Strange & Unexplained":"The Unexplained","Art & Culture":"Forgotten History"
  };
  topics.forEach(topic => { topic.category = categoryOverrides[topic.id] || legacyCategoryMap[topic.category] || "The Human Condition"; });
  const topicIds = new Set(topics.map(topic => topic.id));
  topics.forEach(topic => {
    topic.related = (topic.related || []).filter(id => topicIds.has(id));
  });
  const $ = id => document.getElementById(id);
  let current = topics[0];
  let history = [];
  let saved = [];
  try {
    const stored = JSON.parse(localStorage.getItem("nerdmaxxing-saved") || "[]");
    saved = Array.isArray(stored) ? stored.filter(id => typeof id === "string") : [];
  } catch {
    saved = [];
  }
  let activeCategory = "All";
  let toastTimer;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2100)}
  function filtered(){return topics.filter(t=>activeCategory==="All"||t.category===activeCategory)}
  function pickRandom(excludeCurrent=true){
    let pool=filtered();if(!pool.length)pool=topics;
    if(excludeCurrent&&pool.length>1)pool=pool.filter(t=>t.id!==current?.id);
    const next=pool[Math.floor(Math.random()*pool.length)];
    return next || topics[0];
  }
  function render(topic){
    if(!topic)return;
    current=topic;
    const index=topics.findIndex(t=>t.id===topic.id)+1;
    $("topicCategory").textContent=topic.category.toUpperCase();
    $("readTime").textContent=topic.evidence ? topic.evidence.toUpperCase() : "2 MIN READ";
    $("topicNumber").textContent=String(index).padStart(2,"0");
    $("topicTitle").textContent=topic.title;
    $("topicHook").textContent=topic.hook;
    $("topicBody").textContent=topic.body;
    $("conversationLine").textContent=topic.conversation;
    $("topicTags").innerHTML=topic.tags.map(tag=>'<span class="topic-tag">'+escapeHtml(tag)+'</span>').join("");
    $("topicCount").textContent=String(index).padStart(2,"0")+" / "+String(topics.length).padStart(3,"0");
    $("sourceLink").href=topic.url;
    $("sourceLink").textContent="Explore the source ↗";
    $("sourceCaption").textContent=topic.source;
    $("standaloneLink").href="./topic.html?id="+encodeURIComponent(topic.id);
    $("saveButton").textContent=saved.includes(topic.id)?"♥":"♡";
    $("saveButton").classList.toggle("is-saved",saved.includes(topic.id));
    $("saveButton").setAttribute("aria-label",saved.includes(topic.id)?"Remove saved topic":"Save topic");
    $("feedHeading").textContent=activeCategory==="All"?"A thought worth stealing.":activeCategory+" worth knowing.";
  }
  function shuffle(){const next=pickRandom();history.push(current?.id);render(next)}
  function renderTopicPicker(){
    const list=$("topicPickerList");
    list.innerHTML=topics.map((topic,index)=>
      '<button class="topic-picker-item" type="button" role="option" aria-selected="false" data-topic-id="'+escapeHtml(topic.id)+'"><span>'+String(index+1).padStart(3,"0")+'. '+escapeHtml(topic.title)+'</span><small>'+escapeHtml(topic.category)+'</small></button>'
    ).join("");
    $("pickerCount").textContent=topics.length+" topics in the collection";
  }
  function closeTopicPicker(){
    $("topicPicker").hidden=true;
    $("browseButton").setAttribute("aria-expanded","false");
  }
  function renderCategories(){
    $("categoryGrid").innerHTML=categories.map((c,i)=>{
      const count=c[0]==="All"?topics.length:topics.filter(t=>t.category===c[0]).length;
      const label=c[0]==="All"?"All topics":c[0];
      return '<button class="category-tile '+(activeCategory===c[0]?"active":"")+'" data-category="'+escapeHtml(c[0])+'" type="button"><span class="category-index">'+String(i===0?0:i).padStart(2,"0")+'</span><span class="category-name">'+escapeHtml(label)+'</span><span class="category-description">'+escapeHtml(c[1])+' · '+count+' ideas</span></button>';
    }).join("");
  }
  function setCategory(name){
    activeCategory=name;renderCategories();
    const pool=filtered();if(pool.length)render(pool[Math.floor(Math.random()*pool.length)]);
    $("discover").scrollIntoView({behavior:"smooth",block:"start"});
  }
  function renderSearchResults(query){
    const box=$("searchResults");
    const q=query.trim().toLowerCase();
    if(!q){box.innerHTML="";box.hidden=true;return}
    const matches=topics.filter(t=>(t.title+" "+t.hook+" "+t.category+" "+(t.tags||[]).join(" ")).toLowerCase().includes(q)).slice(0,10);
    box.hidden=false;
    box.innerHTML=matches.length
      ? matches.map(t=>'<a class="search-result" href="./topic.html?id='+encodeURIComponent(t.id)+'"><span><strong>'+escapeHtml(t.title)+'</strong><small>'+escapeHtml(t.category)+'</small></span><span aria-hidden="true">↗</span></a>').join("")
      : '<p class="search-empty">No matching ideas yet. Try another word.</p>';
  }
  function renderSaved(){
    $("savedCount").textContent=saved.length;
    if(!saved.length){showToast("No saved ideas yet. Tap the heart on a topic.");return}
    const savedTopics=topics.filter(t=>saved.includes(t.id));
    const chosen=savedTopics[Math.floor(Math.random()*savedTopics.length)];
    activeCategory="All";renderCategories();render(chosen);showToast("Opening one of your saved ideas");
  }
  $("shuffleButton").addEventListener("click",shuffle);
  $("nextButton").addEventListener("click",shuffle);
  $("rabbitButton").addEventListener("click",()=>{
    const relatedIds=current?.related||[];
    const candidates=relatedIds.map(id=>topics.find(t=>t.id===id)).filter(Boolean);
    if(candidates.length){const next=candidates[Math.floor(Math.random()*candidates.length)];history.push(current.id);render(next);showToast("Down the rabbit hole you go")}
    else shuffle();
    $("discover").scrollIntoView({behavior:"smooth",block:"start"});
  });
  $("browseButton").addEventListener("click",()=>{
    const picker=$("topicPicker");
    const opening=picker.hidden;
    picker.hidden=!opening;
    $("browseButton").setAttribute("aria-expanded",String(opening));
    if(opening) $("topicPickerList").scrollTop=0;
  });
  $("closePicker").addEventListener("click",closeTopicPicker);
  $("topicPickerList").addEventListener("click",event=>{
    const button=event.target.closest("[data-topic-id]");
    if(!button)return;
    const selected=topics.find(topic=>topic.id===button.dataset.topicId);
    if(selected){
      activeCategory="All";
      renderCategories();
      render(selected);
      closeTopicPicker();
      $("discover").scrollIntoView({behavior:"smooth",block:"start"});
    }
  });
  document.addEventListener("click",event=>{
    if(!$("topicPicker").hidden&&!event.target.closest(".browse-wrap"))closeTopicPicker();
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&!$("topicPicker").hidden){closeTopicPicker();$("browseButton").focus();}
  });
  $("topicSearch").addEventListener("input",e=>renderSearchResults(e.target.value));
  $("categoryGrid").addEventListener("click",e=>{const button=e.target.closest("[data-category]");if(button)setCategory(button.dataset.category)});
  $("saveButton").addEventListener("click",()=>{
    if(!current)return;
    saved=saved.includes(current.id)?saved.filter(id=>id!==current.id):[...saved,current.id];
    localStorage.setItem("nerdmaxxing-saved",JSON.stringify(saved));
    render(current);$("savedCount").textContent=saved.length;
    showToast(saved.includes(current.id)?"Saved to your collection":"Removed from saved");
  });
  $("savedToggle").addEventListener("click",renderSaved);
  $("copyButton").addEventListener("click",async()=>{
    const text=current.title+"\n\n"+current.hook+"\n\n"+current.body+"\n\nConversation starter: "+current.conversation+"\n\nSource: "+current.url;
    try{await navigator.clipboard.writeText(text);showToast("Topic copied to clipboard")}
    catch{showToast("Clipboard access isn't available in this browser")}
  });
  $("menuButton").addEventListener("click",()=>{
    const nav=document.querySelector(".header-nav");const open=nav.classList.toggle("open");
    $("menuButton").setAttribute("aria-expanded",String(open));
  });
  $("year").textContent=new Date().getFullYear();
  $("topicCount").textContent="01 / "+String(topics.length).padStart(3,"0");
  renderTopicPicker();renderCategories();render(current);
})();