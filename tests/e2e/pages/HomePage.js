import { expect } from '@playwright/test';

/** Page object for index.html: the top navigation and the about panel. */
export class HomePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.gameLink = page.getByRole('link', { name: 'GAME' });
  }

  // --- Actions ------------------------------------------------------------------

  async open() {
    await this.page.goto('/');
  }

  /** Clicks a link in the top navigation ("ABOUT_US", "GAME", "LEADERBOARD", "LOGIN"). */
  async clickNav(name) {
    await this.page.getByRole('link', { name }).click();
  }

  // --- Checks -------------------------------------------------------------------

  async expectLoaded() {
    await expect(this.page).toHaveTitle('Space_Shooter');
    await expect(this.heading).toHaveText('SPACE_SHOOTER');
  }

  /** The about page is built and served, not the 404 page. */
  async expectAboutPage() {
    await expect(this.page).toHaveURL(/\/views\/about\.html$/);
    await this.expectLoaded();
  }

  async expectGameLink() {
    await expect(this.gameLink).toHaveAttribute('href', './views/game.html');
  }
}
