let expCount = 0;
let eduCount = 0;
let projCount = 0;
let certCount = 0;

let skillsArray = [];

document.addEventListener("DOMContentLoaded", () => {
    addExperience();
    addProject();
    addEducation();
    addCertificate();
    setupSkillsInput();
    updateResume();
});

// --- Mobile Tab Switcher ---
function switchMobileTab(tab) {
    const editor = document.getElementById('editor-view');
    const preview = document.getElementById('preview-view');
    const btnEdit = document.getElementById('nav-btn-edit');
    const btnPreview = document.getElementById('nav-btn-preview');

    if(tab === 'edit') {
        editor.style.display = 'block';
        preview.style.display = 'none';
        btnEdit.classList.add('active');
        btnPreview.classList.remove('active');
    } else {
        editor.style.display = 'none';
        preview.style.display = 'flex';
        btnPreview.classList.add('active');
        btnEdit.classList.remove('active');
    }
}

// --- Dynamic Fields Engine ---
function createDynamicBlock(containerId, countVar, prefix, htmlContent) {
    const id = countVar;
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = `${prefix}-block-${id}`;
    div.innerHTML = `<button class="remove-btn" onclick="removeBlock('${prefix}-block-${id}')">Remove</button>` + htmlContent;
    document.getElementById(containerId).appendChild(div);
}

function addExperience() {
    expCount++;
    createDynamicBlock('experience-list', expCount, 'exp', `
        <input type="text" class="exp-role" placeholder="Job Title" oninput="updateResume()">
        <input type="text" class="exp-company" placeholder="Company Name" oninput="updateResume()">
        <input type="text" class="exp-dates" placeholder="MM/YYYY - MM/YYYY" oninput="updateResume()">
        <textarea class="exp-desc" rows="3" placeholder="Key responsibilities..." oninput="updateResume()"></textarea>
    `);
}

function addProject() {
    projCount++;
    createDynamicBlock('projects-list', projCount, 'proj', `
        <input type="text" class="proj-title" placeholder="Project Title" oninput="updateResume()">
        <input type="text" class="proj-tech" placeholder="Technologies Used" oninput="updateResume()">
        <input type="text" class="proj-dates" placeholder="MM/YYYY - MM/YYYY" oninput="updateResume()">
        <textarea class="proj-desc" rows="3" placeholder="Project details and outcome..." oninput="updateResume()"></textarea>
    `);
}

function addEducation() {
    eduCount++;
    // ADDED: CGPA / Percentage field side-by-side with Graduation Year
    createDynamicBlock('education-list', eduCount, 'edu', `
        <input type="text" class="edu-degree" placeholder="Degree / Certification" oninput="updateResume()">
        <input type="text" class="edu-school" placeholder="Institution" oninput="updateResume()">
        <div class="row">
            <input type="text" class="edu-dates" placeholder="Graduation Year" oninput="updateResume()">
            <input type="text" class="edu-grade" placeholder="CGPA / Percentage" oninput="updateResume()">
        </div>
    `);
}

function addCertificate() {
    certCount++;
    createDynamicBlock('certificates-list', certCount, 'cert', `
        <input type="text" class="cert-name" placeholder="Certificate Name" oninput="updateResume()">
        <input type="text" class="cert-issuer" placeholder="Issuing Organization" oninput="updateResume()">
        <input type="text" class="cert-dates" placeholder="Year" oninput="updateResume()">
    `);
}

function removeBlock(blockId) {
    document.getElementById(blockId).remove();
    updateResume();
}

// --- Skills Tag Logic ---
function setupSkillsInput() {
    const input = document.getElementById('skill-input');
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const val = this.value.trim().replace(',', '');
            if (val && !skillsArray.includes(val)) {
                skillsArray.push(val);
                this.value = '';
                renderSkillsTags();
                updateResume();
            }
        }
    });
}

function removeSkill(index) {
    skillsArray.splice(index, 1);
    renderSkillsTags();
    updateResume();
}

function renderSkillsTags() {
    const container = document.getElementById('skills-tags');
    container.innerHTML = '';
    skillsArray.forEach((skill, index) => {
        container.innerHTML += `<div class="skill-tag">${skill} <span onclick="removeSkill(${index})">×</span></div>`;
    });
}

// --- Main Render Function (WITH DYNAMIC HIDING) ---
function updateResume() {
    document.getElementById('out-name').innerText = document.getElementById('fullName').value || 'Your Name';
    document.getElementById('out-title').innerText = document.getElementById('jobTitle').value || 'Professional Title';
    let email = document.getElementById('email').value;
    let phone = document.getElementById('phone').value;
    document.getElementById('out-contact').innerText = [email, phone].filter(Boolean).join(' | ') || 'contact@details.here';
    
    // Dynamic Summary Hiding
    const summaryText = document.getElementById('summary').value;
    const outSummary = document.getElementById('out-summary');
    outSummary.innerText = summaryText;
    outSummary.closest('.res-section').style.display = summaryText.trim() ? 'block' : 'none';

    // Dynamic Skills Hiding
    const skillsPreview = document.getElementById('out-skills');
    if (skillsArray.length > 0) {
        skillsPreview.innerHTML = skillsArray.map(skill => `<span>${skill}</span>`).join('');
        skillsPreview.closest('.res-section').style.display = 'block';
    } else {
        skillsPreview.closest('.res-section').style.display = 'none';
    }

    const renderArray = (listSelector, mapper) => {
        const blocks = document.querySelectorAll(listSelector);
        let html = '';
        blocks.forEach(block => html += mapper(block));
        return html;
    };

    // Dynamic Experience Hiding
    const expHtml = renderArray('#experience-list .dynamic-item', b => {
        const r = b.querySelector('.exp-role').value, c = b.querySelector('.exp-company').value, d = b.querySelector('.exp-dates').value, desc = b.querySelector('.exp-desc').value;
        return (r || c) ? `<div class="dyn-item"><div class="item-header"><span>${r}</span> <span>${d}</span></div><div class="item-sub">${c}</div><div class="item-desc">${desc}</div></div>` : '';
    });
    document.getElementById('out-experience').innerHTML = expHtml;
    document.getElementById('out-experience').closest('.res-section').style.display = expHtml ? 'block' : 'none';

    // Dynamic Projects Hiding
    const projHtml = renderArray('#projects-list .dynamic-item', b => {
        const t = b.querySelector('.proj-title').value, tech = b.querySelector('.proj-tech').value, d = b.querySelector('.proj-dates').value, desc = b.querySelector('.proj-desc').value;
        return (t || tech) ? `<div class="dyn-item"><div class="item-header"><span>${t}</span> <span>${d}</span></div><div class="item-sub">${tech}</div><div class="item-desc">${desc}</div></div>` : '';
    });
    document.getElementById('out-projects').innerHTML = projHtml;
    document.getElementById('out-projects').closest('.res-section').style.display = projHtml ? 'block' : 'none';

    // Dynamic Education Hiding (UPDATED FOR CGPA/PERCENTAGE)
    const eduHtml = renderArray('#education-list .dynamic-item', b => {
        const deg = b.querySelector('.edu-degree').value, 
              sch = b.querySelector('.edu-school').value, 
              d = b.querySelector('.edu-dates').value,
              grade = b.querySelector('.edu-grade').value; // Fetching grade
              
        const gradeDisplay = grade ? ` | ${grade}` : ''; // Format it nicely with a separator
        return (deg || sch) ? `<div class="dyn-item"><div class="item-header"><span>${deg}</span> <span>${d}</span></div><div class="item-sub">${sch}${gradeDisplay}</div></div>` : '';
    });
    document.getElementById('out-education').innerHTML = eduHtml;
    document.getElementById('out-education').closest('.res-section').style.display = eduHtml ? 'block' : 'none';

    // Dynamic Certificates Hiding
    const certHtml = renderArray('#certificates-list .dynamic-item', b => {
        const n = b.querySelector('.cert-name').value, iss = b.querySelector('.cert-issuer').value, d = b.querySelector('.cert-dates').value;
        return (n || iss) ? `<div class="dyn-item"><div class="item-header"><span>${n}</span> <span>${d}</span></div><div class="item-sub">${iss}</div></div>` : '';
    });
    document.getElementById('out-certificates').innerHTML = certHtml;
    document.getElementById('out-certificates').closest('.res-section').style.display = certHtml ? 'block' : 'none';

    calculateATS();
}

// --- ATS Scoring Engine ---
function calculateATS() {
    let score = 0;
    if(document.getElementById('fullName').value.length > 2) score += 10;
    if(document.getElementById('email').value.includes('@')) score += 10;
    if(document.getElementById('summary').value.length > 50) score += 15;
    if(skillsArray.length > 3) score += 15; 
    
    if(document.querySelectorAll('#experience-list .dynamic-item .exp-role')[0]?.value) score += 20;
    if(document.querySelectorAll('#education-list .dynamic-item .edu-degree')[0]?.value) score += 10;
    if(document.querySelectorAll('#projects-list .dynamic-item .proj-title')[0]?.value) score += 10;
    if(document.querySelectorAll('#certificates-list .dynamic-item .cert-name')[0]?.value) score += 10;

    const fillBar = document.getElementById('ats-fill');
    const scoreText = document.getElementById('ats-score-text');
    
    fillBar.style.width = `${score}%`;
    scoreText.innerText = `${score}%`;

    if(score < 40) fillBar.style.backgroundColor = 'var(--ats-low)';
    else if (score < 80) fillBar.style.backgroundColor = 'var(--ats-med)';
    else fillBar.style.backgroundColor = 'var(--ats-high)';
}

function changeTemplate(className) {
    document.getElementById('resume-document').className = `resume-paper ${className}`;
}

// --- PDF DOWNLOAD ---
function downloadPDF() {
    const element = document.getElementById('resume-document');
    const wrapper = document.querySelector('.scale-wrapper');
    const originalTransform = wrapper.style.transform;
    
    wrapper.style.transform = 'none';
    element.style.minHeight = 'auto'; 
    element.style.overflow = 'hidden';

    html2pdf().set({
        margin: 0, filename: 'Professional_Resume.pdf', image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, scrollY: 0 }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }).from(element).save().then(() => {
        wrapper.style.transform = originalTransform;
        element.style.minHeight = '';
        element.style.overflow = '';
    });
}

// --- ADVANCED AI MOCK GENERATOR ---
function generateMockData() {
    const rawPrompt = document.getElementById('ai-prompt').value;
    const feedback = document.getElementById('ai-feedback');
    if(!rawPrompt) { feedback.innerText = "Please enter a prompt."; return; }

    feedback.innerText = "Analyzing keywords and generating profile...";
    feedback.style.color = "var(--primary)";

    const p = rawPrompt.toLowerCase();
    const isFresher = p.includes('fresher') || p.includes('student') || p.includes('entry');
    
    // 1. GENERIC DEFAULT FALLBACK
    let profile = {
        title: isFresher ? "Aspiring Professional" : "Experienced Professional",
        summary: "Highly motivated and adaptable professional with a strong foundation in core business operations, problem-solving, and cross-functional collaboration. Committed to driving continuous improvement and delivering measurable results.",
        skills: ["Communication", "Project Management", "Problem Solving", "Team Leadership", "Data Entry", "MS Office"],
        experience: [{ role: "Operations Coordinator", comp: "Global Solutions Inc.", date: "Jan 2021 - Present", desc: "• Streamlined daily operations resulting in a 15% increase in efficiency.\n• Coordinated cross-departmental projects and managed client communications." }],
        projects: [{ title: "Process Optimization Initiative", tech: "Excel, Process Mapping", date: "2023", desc: "• Redesigned workflow protocols reducing task completion time by 20%." }],
        education: [{ deg: "Bachelor's Degree", sch: "State University", dates: "2019 - 2023", grade: "CGPA: 8.2/10" }]
    };

    // 2. Data Science / AI Specific Block
    if (p.includes('data') || p.includes('ai') || p.includes('ml') || p.includes('machine learning')) {
        profile.title = isFresher ? "Junior Data Scientist" : "Data Scientist";
        profile.summary = "Results-driven Data Scientist with expertise in machine learning, generative AI architectures, and predictive analytics. Proven track record of leveraging complex data to drive actionable business decisions.";
        profile.skills = ["Machine Learning", "Python", "SQL", "Generative AI", "Firebase", "Web Development"];
        profile.experience = [{ role: "Data Scientist", comp: "American Express", date: "Oct 2023 - Present", desc: "• Designed predictive models to optimize risk assessment.\n• Analyzed large datasets to uncover spending patterns." },
                              { role: "Machine Learning Associate", comp: "Amazon", date: "Nov 2022 - Oct 2023", desc: "• Contributed to core ML pipelines improving recommendation algorithms." }];
        profile.projects = [{ title: "Paper2Code Prediction", tech: "Machine Learning, Python", date: "2023 - 2024", desc: "• Engineered a predictive model to translate academic paper structures into functional code components." }];
        profile.education = [
            { deg: "Master of Technology", sch: "Indian Institute of Technology, Jodhpur", dates: "2024 - 2026", grade: "CGPA: 8.8/10" },
            { deg: "Bachelor of Technology", sch: "Dronacharya College of Engineering, Gurgaon", dates: "2019 - 2023", grade: "85%" }
        ];

    // 3. BCA / MCA / Software Block
    } else if (p.includes('bca') || p.includes('mca') || p.includes('software') || p.includes('web')) {
        profile.title = isFresher ? "Junior Software Engineer" : "Full Stack Developer";
        profile.summary = "Passionate Software Engineer specializing in building scalable web applications. Strong foundation in object-oriented programming and modern JavaScript frameworks.";
        profile.skills = ["Java", "JavaScript", "React", "Node.js", "MongoDB", "Git"];
        profile.experience = [{ role: "Software Engineer", comp: "TechNova Solutions", date: "Aug 2021 - Present", desc: "• Developed RESTful APIs improving data retrieval speed by 30%.\n• Collaborated with UI/UX teams to implement responsive designs." }];
        profile.projects = [{ title: "E-Commerce Web Portal", tech: "MERN Stack", date: "2023", desc: "• Built a fully functional e-commerce platform with Stripe payment integration." }];
        
        if (p.includes('mca')) {
            profile.education = [
                { deg: "Master of Computer Applications (MCA)", sch: "Top Tier University", dates: "2023 - 2025", grade: "CGPA: 9.0/10" },
                { deg: "Bachelor of Computer Applications (BCA)", sch: "State University", dates: "2020 - 2023", grade: "88%" }
            ];
        } else {
            profile.education = [{ deg: "Bachelor of Computer Applications (BCA)", sch: "State University", dates: "2020 - 2023", grade: "82%" }];
        }
    
    // 4. BBA / MBA / Management Block
    } else if (p.includes('mba') || p.includes('bba') || p.includes('management') || p.includes('business')) {
        profile.title = isFresher ? "Management Trainee" : "Business Operations Manager";
        profile.summary = "Strategic business professional with a focus on operational efficiency and market expansion. Adept at leading cross-functional teams to deliver high-impact projects.";
        profile.skills = ["Strategic Planning", "Data Analysis", "Project Management", "Agile/Scrum", "CRM", "Financial Modeling"];
        profile.experience = [{ role: "Operations Manager", comp: "Global Enterprises Ltd.", date: "2020 - Present", desc: "• Spearheaded a process improvement initiative saving $50k annually.\n• Managed a team of 15 members to execute quarterly marketing campaigns." }];
        profile.projects = [{ title: "Market Entry Strategy for APAC", tech: "Tableau, Excel", date: "2023", desc: "• Conducted comprehensive market research to identify 3 new geographic expansion targets." }];
        
        if (p.includes('mba')) {
            profile.education = [
                { deg: "Master of Business Administration (MBA)", sch: "Premier Business School", dates: "2023 - 2025", grade: "CGPA: 8.5/10" },
                { deg: "Bachelor of Business Administration (BBA)", sch: "State Commerce College", dates: "2020 - 2023", grade: "78%" }
            ];
        } else {
            profile.education = [{ deg: "Bachelor of Business Administration (BBA)", sch: "State Commerce College", dates: "2020 - 2023", grade: "75%" }];
        }
    
    // 5. B.Com / Commerce Block
    } else if (p.includes('b.com') || p.includes('bcom') || p.includes('commerce')) {
        profile.title = isFresher ? "Junior Financial Analyst" : "Senior Accountant";
        profile.summary = "Detail-oriented financial professional with strong expertise in accounting principles, taxation, and corporate finance. Committed to ensuring accurate financial reporting.";
        profile.skills = ["Tally ERP 9", "Advanced Excel", "Taxation (GST/TDS)", "Financial Auditing", "Bookkeeping"];
        profile.experience = [{ role: "Accountant", comp: "KPMG / Ernst & Young Associates", date: "2019 - Present", desc: "• Assisted in conducting statutory audits for 5+ mid-cap clients.\n• Reconciled bank statements and managed accounts payable/receivable." }];
        profile.projects = [{ title: "Corporate Tax Optimization Model", tech: "MS Excel", date: "2022", desc: "• Developed a macro-enabled workbook to automate tax liability calculations." }];
        profile.education = [{ deg: "Bachelor of Commerce (B.Com)", sch: "City Commerce College", dates: "2020 - 2023", grade: "80%" }];
    
    // 6. LLB / Law Block
    } else if (p.includes('llb') || p.includes('law')) {
        profile.title = isFresher ? "Junior Legal Associate" : "Corporate Legal Advisor";
        profile.summary = "Dedicated legal professional specializing in corporate law and contract drafting. Excellent research skills with a track record of providing actionable legal counsel.";
        profile.skills = ["Contract Drafting", "Legal Research", "Corporate Law", "Negotiation", "Litigation Support"];
        profile.experience = [{ role: "Associate Advocate", comp: "Justice Chambers", date: "2020 - Present", desc: "• Drafted and reviewed over 100+ commercial vendor agreements.\n• Represented corporate clients in pre-litigation arbitration sessions." }];
        profile.projects = [{ title: "M&A Due Diligence", tech: "Legal Research", date: "2023", desc: "• Conducted extensive compliance due diligence for a $10M corporate acquisition." }];
        profile.education = [{ deg: "Bachelor of Laws (LLB)", sch: "National Law University", dates: "2019 - 2024", grade: "CGPA: 7.9/10" }];
    }

    // Fresher Override Logic
    if (isFresher) {
        profile.experience = []; // Empty the experience array for freshers
    }

    // Populate the UI after delay
    setTimeout(() => {
        document.getElementById('fullName').value = "Bhavesh Arora";
        document.getElementById('email').value = "bhavesh.arora@example.com";
        document.getElementById('phone').value = "+91 98765 43210";
        document.getElementById('jobTitle').value = profile.title;
        document.getElementById('summary').value = profile.summary;
        
        skillsArray = profile.skills;
        renderSkillsTags();

        // Dynamically Inject Experience
        document.getElementById('experience-list').innerHTML = ''; expCount = 0; 
        profile.experience.forEach(exp => {
            addExperience();
            let b = document.querySelectorAll('#experience-list .dynamic-item')[expCount - 1];
            b.querySelector('.exp-role').value = exp.role; 
            b.querySelector('.exp-company').value = exp.comp; 
            b.querySelector('.exp-dates').value = exp.date;
            b.querySelector('.exp-desc').value = exp.desc;
        });

        // Dynamically Inject Projects
        document.getElementById('projects-list').innerHTML = ''; projCount = 0; 
        profile.projects.forEach(proj => {
            addProject();
            let p = document.querySelectorAll('#projects-list .dynamic-item')[projCount - 1];
            p.querySelector('.proj-title').value = proj.title; 
            p.querySelector('.proj-tech').value = proj.tech; 
            p.querySelector('.proj-dates').value = proj.date;
            p.querySelector('.proj-desc').value = proj.desc;
        });

        // Dynamically Inject Education (WITH GRADE)
        document.getElementById('education-list').innerHTML = ''; eduCount = 0; 
        profile.education.forEach(edu => {
            addEducation();
            let e = document.querySelectorAll('#education-list .dynamic-item')[eduCount - 1];
            e.querySelector('.edu-degree').value = edu.deg; 
            e.querySelector('.edu-school').value = edu.sch; 
            e.querySelector('.edu-dates').value = edu.dates;
            e.querySelector('.edu-grade').value = edu.grade || ""; // Inject grade
        });

        updateResume(); 
        
        if (window.innerWidth <= 900) switchMobileTab('preview');

        feedback.innerText = "✨ Tailored resume generated successfully!";
        feedback.style.color = "var(--ats-high)";
    }, 1200);
}