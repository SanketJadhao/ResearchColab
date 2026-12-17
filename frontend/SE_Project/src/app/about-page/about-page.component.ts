import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-page',
  imports: [MatIconModule, RouterLink],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.css',
})
export class AboutPageComponent {
  readonly paths = [
    {
      title: 'Join a project',
      steps: [
        {
          title: 'Look around',
          text: 'Search public projects by topic, skill or researcher. You don’t need an account.',
        },
        {
          title: 'Fill in your profile',
          text: 'Add your affiliation, skills and a short bio, so owners know who is asking.',
        },
        {
          title: 'Ask to join',
          text: 'Choose a role and say what you’d like to work on. The owner accepts or declines.',
        },
      ],
    },
    {
      title: 'Start a project',
      steps: [
        {
          title: 'Describe it',
          text: 'Give it a title, a description and the skills you’re missing.',
        },
        {
          title: 'Make it public when you’re ready',
          text: 'Public projects show up under Explore, where others can ask to join.',
        },
        {
          title: 'Build the team',
          text: 'Invite people by email as researchers, programmers or editors, and answer requests.',
        },
      ],
    },
  ];

  readonly facts = [
    {
      icon: 'lock',
      title: 'Private means private',
      text: 'Only the team and people invited to it can open a private project. It never shows up in search.',
    },
    {
      icon: 'edit',
      title: 'Owners stay in charge',
      text: 'Only the owner can change a project, invite people or accept requests.',
    },
    {
      icon: 'mail',
      title: 'Emails stay off profiles',
      text: 'Yours isn’t shown on your profile or projects. Owners see it when you ask to join.',
    },
  ];

  readonly team = [
    { name: 'Gianfranco Cortes-Arroyo', initials: 'GC', role: 'Back-end' },
    { name: 'Sri Vaishnavi Borusu', initials: 'SB', role: 'Back-end' },
    { name: 'Bo-Hao Wang', initials: 'BW', role: 'Front-end' },
    { name: 'Sanket Jadhao', initials: 'SJ', role: 'Front-end' },
  ];

  scrollTo(section: HTMLElement) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }
}
