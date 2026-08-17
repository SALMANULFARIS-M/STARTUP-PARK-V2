import { Component } from '@angular/core';

interface EnquiryType {
  id: string;
  label: string;
}

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly enquiryTypes: EnquiryType[] = [
    { id: 'founder', label: 'Founder' },
    { id: 'startup', label: 'Startup' },
    { id: 'investor', label: 'Investor' },
    { id: 'mentor', label: 'Mentor' },
    { id: 'partner', label: 'Partner' },
    { id: 'government', label: 'Government / Institution' },
    { id: 'space', label: 'Coworking / Space' },
    { id: 'event', label: 'Event' },
    { id: 'general', label: 'General enquiry' },
  ];
}
