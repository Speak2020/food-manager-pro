// Navigation stack manager for maintaining tab-specific navigation history
class NavigationStackManager {
  constructor() {
    this.stacks = {
      Home: ['Home'],
      PracticeExams: ['PracticeExams'],
      Flashcards: ['Flashcards'],
      Resources: ['Resources']
    };
    this.currentTab = 'Home';
  }

  setCurrentTab(tab) {
    this.currentTab = tab;
  }

  getCurrentTab() {
    return this.currentTab;
  }

  push(tab, page) {
    if (!this.stacks[tab]) {
      this.stacks[tab] = [tab];
    }
    
    const stack = this.stacks[tab];
    if (stack[stack.length - 1] !== page) {
      stack.push(page);
    }
  }

  pop(tab) {
    const stack = this.stacks[tab];
    if (stack && stack.length > 1) {
      stack.pop();
      return stack[stack.length - 1];
    }
    return tab;
  }

  reset(tab) {
    this.stacks[tab] = [tab];
  }

  canGoBack(tab) {
    const stack = this.stacks[tab];
    return stack && stack.length > 1;
  }

  getStack(tab) {
    return this.stacks[tab] || [tab];
  }
}

export const navStackManager = new NavigationStackManager();