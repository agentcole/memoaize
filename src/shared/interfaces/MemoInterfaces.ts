export interface MemoInterface {
  id: number;
  title: string;
  promptTemplate: string;
  description: string;
  icon: string;
  hasCustomInput: boolean;
  customInput?: string;
  active: boolean;
  created: number;
  categories: string[];
}
export interface MemoCategoryInterface {
    id: string;
    insertContext: string; // e.g. every note about movies should be stored here
    
    // memos: MemoInterface[];

}