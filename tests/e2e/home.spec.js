import { test } from './fixtures.js';

test.describe('Home page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('has the site title', async ({ homePage }) => {
    await homePage.expectLoaded();
  });

  test('the Game link points at the game page', async ({ homePage }) => {
    await homePage.expectGameLink();
  });

  test('the About link opens the about page', async ({ homePage }) => {
    await homePage.clickNav('ABOUT_US');
    await homePage.expectAboutPage();
  });
});
