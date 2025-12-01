import {Locator, Page} from "@playwright/test";

export class TodoPage {
    readonly URL = 'https://todo-app.tallinn-learning.ee/'
    readonly page: Page
    readonly input: Locator
    readonly items: Locator
    readonly completedFilter: Locator
    readonly activeFilter: Locator
    readonly allFilter: Locator
    readonly toggle: Locator
    readonly clearCompletedButton: Locator
    readonly deleteIcon: Locator
    readonly todoItems: Locator
    readonly deleteButton: Locator
    readonly editInput: Locator

    constructor(page: Page) {
        this.page = page;
        this.input = page.getByTestId('text-input')
        this.items = page.getByTestId('todo-item-label')
        this.completedFilter = page.getByRole('link', { name: 'Completed'})
        this.activeFilter = page.getByRole('link', { name: 'Active' })
        this.allFilter = page.getByRole('link', { name: 'All' })
        this.toggle = page.getByTestId('todo-item-toggle')
        this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' })
        this.deleteIcon = page.getByRole('button', { name: '×' })
        this.todoItems = page.getByTestId('todo-item')
        this.deleteButton = page.getByTestId('todo-item-button')
        this.editInput = page.getByTestId('text-input')
    }

   async open() {
        await this.page.goto(this.URL);
   }

    async addItem(name:string){
        await this.input.fill(name)
        await this.input.press('Enter')
    }

    async filterCompletedItem(){
        await this.completedFilter.click()
    }

    async filterActiveItem(){
        await this.activeFilter.click()
    }

    async filterAllItem(){
        await this.allFilter.click()
    }

    async selectToggle(){
        await this.toggle.click()
    }

    async clearCompleted(){
        await this.clearCompletedButton.click()
    }

    async deleteItem(){
        await this.deleteButton.click()
    }

    async clickDeleteIcon(){
        await this.deleteIcon.click()
    }

    async renameItem(newText: string){
        const item = this.todoItems.first()
        await item.dblclick()
        const editField = item.getByTestId('text-input')
        await editField.fill(newText)
        await editField.press('Enter')
    }
}

