---
layout: reading
title: About
description: My work at BNY, research at Polytechnique Montréal and the projects I built with friends at IIT Tirupati.
permalink: /about/
weight: 3
---

# about me

i’m Siddhartha, a software engineer II based in Chennai on BNY’s Global Payments &amp; Trade team.

i studied computer science at IIT Tirupati. most of the [projects]({{ '/#projects' | relative_url }}) here are things my friends and i built together at hackathons.

away from the keyboard, i’m usually up for chess, badminton or table tennis.

### [Skills](#skills)

<div class="skill-grid">
  <section>
    <h4>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/></svg>
      Languages
    </h4>
    <ul>
      <li>C</li>
      <li>C++</li>
      <li>Java</li>
      <li>Python</li>
      <li>JavaScript</li>
      <li>TypeScript</li>
      <li>SQL</li>
    </ul>
  </section>
  <section>
    <h4>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>
      Libraries and frameworks
    </h4>
    <ul>
      <li>Spring Boot</li>
      <li>React</li>
      <li>React Native</li>
      <li>Django</li>
      <li>Next.js</li>
      <li>C++ STL</li>
    </ul>
  </section>
  <section>
    <h4>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0"/></svg>
      Databases
    </h4>
    <ul>
      <li>MySQL</li>
      <li>Oracle</li>
      <li>Redis</li>
      <li>MongoDB</li>
    </ul>
  </section>
  <section>
    <h4>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h4v4H3zM3 15h4v4H3zM17 3h4v4h-4zM17 17h4v4h-4zM7 7l10-2M7 17l10 2M7 7l10 12M7 17L17 5"/></svg>
      Machine learning
    </h4>
    <ul>
      <li>PyTorch</li>
      <li>LLMs</li>
      <li>Federated learning</li>
    </ul>
  </section>
  <section>
    <h4>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12h5l3-9 4 18 3-9h5"/></svg>
      Deployment and monitoring
    </h4>
    <ul>
      <li>Git</li>
      <li>GitLab CI/CD</li>
      <li>GitHub Actions</li>
      <li>Google App Engine</li>
      <li>Splunk</li>
      <li>AppDynamics</li>
    </ul>
  </section>
  <section>
    <h4>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4"/></svg>
      Computer science
    </h4>
    <ul>
      <li>Data structures and algorithms</li>
      <li>REST APIs</li>
      <li>Microservices</li>
      <li>Object-oriented programming</li>
      <li>Networks</li>
    </ul>
  </section>
</div>

### [Experience](#experience)

<div class="row">
  <div class="col-12">
    <div class="card mb-2">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 class="card-title mb-0">BNY</h5>
        </div>
        <h6 class="text-muted">Global Payments &amp; Trade · Chennai</h6>
        {% include valley/career.html %}
        <ul class="card-text text-small mt-2">
          <li>i built a secure agent that turns questions into SQL queries. it cut the average response time for customer enquiries by 95% and was adopted across the platform.</li>
          <li>i built a multithreaded payment processor that handles over 500 transactions a second across five payment rails. automating file replays with Amazon S3 and message queues cut incidents by 40%.</li>
          <li>i designed an event-driven service that processes onboarding files and handles over 300 requests a second. file replays and an audit trail cut manual work by 40%.</li>
          <li>i designed a custom workflow for a swarm of AI agents to map and untangle dependencies across 800+ Java files. that helped me separate core business logic from controllers.</li>
          <li>i integrated BNY’s global ledger into payment flows to record and validate account entries.</li>
          <li>i triaged and fixed over 150 vulnerabilities, including issues found during AI-assisted penetration testing.</li>
          <li>i mentored interns on file replay systems for payments and client onboarding.</li>
        </ul>
      </div>
    </div>
    <div class="card mb-2">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 id="swat-lab" class="card-title mb-0">
            SWAT Lab · Polytechnique Montréal
          </h5>
        <span class="badge">June – July 2023</span>
        </div>
        <h6 class="text-muted">Research Intern · Remote</h6>
        <ul class="card-text text-small mt-2">
          <li>i trained CodeBERT on 100,000+ examples from open-source projects to recognise changes like renaming a method or extracting one.</li>
        </ul>
        {% include valley/references.html project="swat-lab" %}
      </div>
    </div>
  </div>
</div>

<br />

### [Publications](#publications)

<div class="row">
  <div class="col-12">
    <div class="card mb-2">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 class="card-title mb-0">
            LLM2FedLLM — A Tool for Simulating Federated LLMs for Software
            Engineering Tasks
          </h5>
        </div>
        <h6 class="text-muted">
          Jahnavi Kumar, <strong>Siddhartha Gandu</strong>, Sridhar Chimalakonda
        </h6>
        <p class="card-text text-small">
          <em
            >2025 IEEE/ACM 33rd International Conference on Program
            Comprehension (ICPC)</em
          ><br />
          <a href="https://doi.org/10.1109/ICPC66645.2025.00052">Read the paper on IEEE Xplore ↗</a>
        </p>
      </div>
    </div>
  </div>
</div>

<br />

### [Education](#education)

<div class="row g-3">
  <div class="col-12">
    <div class="card mb-2">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 class="card-title mb-0">
            Indian Institute of Technology Tirupati
          </h5>
        <span class="badge">2020 – 2024</span>
        </div>
        <h6 class="text-muted">
          Bachelor of Technology in Computer Science and Engineering
        </h6>
        <span class="badge rounded-pill border ms-2">CGPA 9.37/10</span>
        <div>
          <h6 class="mt-3 mb-1 font-weight-bold">Selected courses</h6>
            <div class="row">
              <div class="col-auto">
                <span class="badge rounded-pill bg-light text-dark border me-1 mb-1">Data structures and algorithms</span>
                <span class="badge rounded-pill bg-light text-dark border me-1 mb-1">Database systems</span>
                <span class="badge rounded-pill bg-light text-dark border me-1 mb-1">Operating Systems</span>
                <span class="badge rounded-pill bg-light text-dark border me-1 mb-1">Computer Networks</span>
                <span class="badge rounded-pill bg-light text-dark border me-1 mb-1">Software Engineering</span>
                <span class="badge rounded-pill bg-light text-dark border me-1 mb-1">Artificial Intelligence</span>
              </div>
            </div>
        </div>
      </div>
    </div>
    <div class="card mb-2">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 class="card-title mb-0">Narayana Junior College</h5>
          <span class="badge">2018 – 2020</span>
        </div>
        <h6 class="text-muted">Class 12 (BIEAP)
        </h6>
          <span class="badge rounded-pill border ms-2">98%</span>
      </div>
    </div>
    <div class="card mb-2">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 class="card-title mb-0">Loyola Public School, Guntur</h5>
          <span class="badge">2008 – 2018</span>
        </div>
        <h6 class="text-muted">Class 10 (ICSE)
        </h6>
          <span class="badge rounded-pill border ms-2">96.5%</span>
      </div>
    </div>
  </div>
</div>

<br />

### [Hackathons](#hackathons)

<div class="row g-4">
  <div class="col-12">
    <div class="card mb-2">
      <div class="card-body">
        <h5>BNY · Global Payments &amp; Trade</h5>
        <h6>Year-End Global Hackathon · Winner · 2025</h6>
        <p>BNY also named me an AI Pioneer at the AI4X Bootcamp.</p>
      </div>
    </div>
  </div>
</div>

{% for project in site.data.valley.first.entries %}
<section class="project-references" id="{{ project.id }}">
  <h4><a href="{{ '/projects/' | append: project.id | relative_url }}">{{ project.title }} ↗</a></h4>
  <p>{{ project.award.event }} · {{ project.period }}<br>{{ project.award.result }}</p>
  {% include valley/references.html project=project.id %}
</section>
{% endfor %}

{% include valley/preview.html %}
