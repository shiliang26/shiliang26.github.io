function createProjectElement(id, project){
    /* Create an element in Project
    tag: some tags
    title: title of the project or publications
    paper_url: link to the paper
    authors: authors
    conference: publication venue
    image (optional): directory to project image
    others (optional): anything else
    */
    if (project.tag == null)
        project.tag = id;
    if (project.others == null)
        project.others = "";

    html_img = `<img src='${project.image}' style="max-width: 200px">`
    // Pill style shared by the venue, internship and link badges
    const pill = (bg, fg) => `display:inline-flex; align-items:center; gap:5px; padding:1px 8px; margin-right:6px; ` +
      `background:${bg}; color:${fg}; border-radius:10px; font-size:13px; font-weight:600; line-height:18px;`;
    // Paper / Code links as outlined pills (same size as the badges, 1px border in place of 1px padding)
    const linkPill = (url, text) =>
      `<a href="${url}" style="${pill("transparent", "#1772d0")} padding:0 8px; border:1px solid #b9d2ee;">${text}</a>`;
    let paperLink = project.paper_url ? linkPill(project.paper_url, "Paper") : "";
    let codeLink = project.code_url ? linkPill(project.code_url, "Code") : "";
    let links = paperLink + codeLink;
    // Venue badge: blue for published venues, grey for in submission / under review / preprint
    let pending = /submission|review|preprint/i.test(project.conference || "");
    let venueBadge = project.conference
      ? `<span style="${pending ? pill("#f0f0f0", "#666") : pill("#e3eefb", "#1a5fb4")}">${project.conference}</span>`
      : "";
    // Optional internship badge, e.g. internship: {company: "Amazon", logo: "figures/logos/amazon.png"}
    let internshipBadge = project.internship
      ? `<span style="${pill("#f0f0f0", "#555")} font-weight:400;">` +
        (project.internship.logo ? `<img src="${project.internship.logo}" alt="" style="height:13px; width:13px; border-radius:3px;">` : "") +
        `${project.internship.company} Internship</span>`
      : "";
    let othersSection = project.others ? `<div style="margin-top:8px;">${project.others}</div>` : "";
    // Venue + internship badges share one line with the Paper / Code links, under the authors
    let metaLine = venueBadge + internshipBadge + links;
    html_txt = `<p style="margin:0;">
      <papertitle>${project.title}</papertitle>
      <br>
      ${project.authors}
      </p>
      <div style="margin-top:4px; line-height:22px;">${metaLine}</div>
      ${othersSection}`

    document.getElementById(id + "-img").style.verticalAlign = "top";
    document.getElementById(id + "-img").innerHTML = html_img;
    document.getElementById(id + "-txt").innerHTML = html_txt;
}


function createSimpleElement(id, project){
    /* Create a simple element
    tag: some tags
    title: title of the project or publications
    paper_url: link to the paper
    authors: authors
    time: time
    image (optional): directory to project image
    others (optional): anything else
    */
    if (project.tag == null)
        project.tag = id;
    if (project.others == null)
        project.others = "";

    html_img = `<img src='${project.image}' style="max-width: 200px"></div></div>`

    // Conditionally create link for title based on the existence of project.paper_url
    if (project.paper_url) {
        html_txt = `<p>
          <a href="${project.paper_url}"><papertitle>${project.title}</papertitle></a>
          <br>
          ${project.authors}
          <br>
          <em>${project.time}</em>
          <br>
          <br>
          ${project.others}`
    } else {
        html_txt = `<p>
          <papertitle>${project.title}</papertitle>
          <br>
          ${project.authors}
          <br>
          <em>${project.time}</em>
          <br>
          <br>

          ${project.others}`
    }

    document.getElementById(id + "-img").innerHTML = html_img;
    document.getElementById(id + "-txt").innerHTML = html_txt;
}
