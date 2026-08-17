export interface ProgramStage {
  id: string;
  number: string;
  title: string;
  description: string;
  /** 'sourced' = from approved documentation, 'draft-generic' = placeholder framing pending official copy. */
  copyStatus: 'sourced' | 'draft-generic';
}
