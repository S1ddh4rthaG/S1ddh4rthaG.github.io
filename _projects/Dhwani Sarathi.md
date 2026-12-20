---
name: Dhwani Sarathi
tools: [React Native, Django, Firebase]
image: /assets/imgs/DhwaniSarathi.png
description: A hearing test children can take on a phone, with a classroom view so teachers can monitor the whole group.
---

# Dhwani Sarathi

## Smart India Hackathon 2023 · Winner

The brief was to build a hearing test for a mobile phone. We also wanted a teacher to be able to run a screening for an entire class. We added a classroom view that shows who has finished and lets the teacher open each child’s hearing chart.

{% assign project = site.data.valley.first.entries | where: "id", "dhwani-sarathi" | first %}
{% include elements/figure.html image=project.photo.path alt=project.photo.alt caption="The six of us after the final in Udaipur, December 2023." %}

## One ear at a time

The app checks the background noise, then plays tones at different pitches and volumes. The child taps **Yes** or **No** to say whether they heard each one. They can replay a tone if they’re unsure.

{% include elements/figure.html image="/assets/valley/Test_audiometer.png" alt="Two test screens with a highlighted ear, a replay button and large Yes and No buttons" caption="The unmasked and masked tests share the same controls." %}

## From a test to a class record

The app plots the quietest tone the child heard at each pitch on an audiogram. Teachers can pull up each child’s results from a class list, add an older paper audiogram and find nearby hearing specialists.

We built the test in React Native and used Django and Firebase to manage student records and sync results.

### Team GPS4

Siddhartha Gandu, Sachin Kumar Sahu, Palivela Ganesh Priyatham, Preethi Varsha Marivina, Swami Ramchandra Kedari and Sirish Sekhar.

{% include elements/button.html link="https://github.com/S1ddh4rthaG/DhwaniSarathi/raw/main/Team%20gps4%20SIH1403.pdf" text="Read our proposal (PDF)" %}
{% include elements/button.html link="https://github.com/S1ddh4rthaG/DhwaniSarathi" text="Source code on GitHub" %}
