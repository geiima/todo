import { test, expect } from '@playwright/test';
import {TodoPage} from "../pages/TodoPage.js";

let todoPage: TodoPage;

    test.beforeEach(async ({ page }) => {
    await page.goto('https://todo-app.tallinn-learning.ee/');
    todoPage = new TodoPage(page);
});

    test('Create one todo item', async () => {
        await todoPage.addItem('buy milk')
        await expect(todoPage.items).toBeVisible()
    });

    test('Create two todo items', async () => {
        await todoPage.addItem('buy bread')
        await todoPage.addItem('buy meat')
        await expect(todoPage.items).toHaveCount(2)
    });

    test('Filter "Completed" todo items', async () => {
        await todoPage.addItem('buy tomatoes')
        await todoPage.addItem('buy apples')
        await todoPage.filterCompletedItem()
        await expect(todoPage.items).toHaveCount(0)
    });

    test('Filter "Active" todo items', async () => {
        await todoPage.addItem('buy milk')
        await todoPage.addItem('buy bread')
        await todoPage.filterActiveItem()
        await expect(todoPage.items).toHaveCount(2)
    });

    test('Filter "All" todo items', async () => {
        await todoPage.addItem('buy milk')
        await todoPage.addItem('buy bread')
        await todoPage.filterAllItem()
        await expect(todoPage.items).toHaveCount(2)
    });

    test('Filter "Active" and "Completed" todo items', async () => {
        await todoPage.addItem('buy eggs')
        await todoPage.selectToggle()
        await todoPage.filterActiveItem()
        await expect(todoPage.items).toHaveCount(0)
        await todoPage.filterCompletedItem()
        await expect(todoPage.items).toHaveCount(1)
    });

    test('Verify clear completed', async () => {
        await todoPage.addItem('buy eggs')
        await expect(todoPage.clearCompletedButton).toBeVisible()
        await expect(todoPage.items).toHaveCount(1)
        await todoPage.selectToggle()
        await todoPage.clearCompleted()
        await expect(todoPage.items).toHaveCount(0)
    });

    test('Delete todo item', async () => {
        await todoPage.addItem('buy eggs')
        await todoPage.items.hover()
        await todoPage.deleteItem()
        await expect(todoPage.items).toHaveCount(0)
    });

    test('Delete one of two items and verify only one remains', async () => {
        await todoPage.addItem('buy milk')
        await todoPage.addItem('buy bread')
        await todoPage.items.filter({hasText: 'buy milk'}).hover()
        await todoPage.clickDeleteIcon()
        await expect(todoPage.items).toHaveCount(1)
    });

    test('Change todo item name', async () => {
        await todoPage.addItem('buy')
        await todoPage.renameItem('buy milk')
        await expect(todoPage.items).toHaveText('buy milk')
    });

    test('Empty input does not add todo item', async () => {
    await todoPage.addItem('')
    await expect(todoPage.items).toHaveCount(0)
    });

