const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');
const path = require('path');

describe('Podcast Route Integration Tests', function() {
  describe('GET /podhaven/podcast', function() {
    it('should return 400 when feedURL is missing', async function() {
      const response = await request(app)
        .get('/podhaven/podcast')
        .expect(400);

      expect(response.text).to.include('Missing Feed URL');
    });

    it('should return 400 when feedURL is invalid', async function() {
      const response = await request(app)
        .get('/podhaven/podcast?feedURL=not-a-valid-url')
        .expect(400);

      expect(response.text).to.include('Invalid Feed URL');
    });

    it('should render podcast page with valid local feed', async function() {
      const feedPath = path.join(__dirname, 'fixtures', 'sample-valid-feed.xml');
      const feedURL = 'file://' + feedPath;

      const response = await request(app)
        .get('/podhaven/podcast')
        .query({ feedURL })
        .expect(200);

      // Check that response includes podcast content
      expect(response.text).to.include('The Daily');
      expect(response.text).to.include('Episodes');
      expect(response.text).to.include('Open in PodHaven');
    });

    it('should handle RSS feed parsing errors gracefully', async function() {
      const feedPath = path.join(__dirname, 'fixtures', 'malformed-feed.xml');
      const feedURL = 'file://' + feedPath;

      const response = await request(app)
        .get('/podhaven/podcast')
        .query({ feedURL })
        .expect(500);

      expect(response.text).to.include('Feed Error');
      expect(response.text).to.include('Unable to fetch or parse');
    });

    it('should include PodHaven share links in the response', async function() {
      const feedPath = path.join(__dirname, 'fixtures', 'sample-valid-feed.xml');
      const feedURL = 'file://' + feedPath;

      const response = await request(app)
        .get('/podhaven/podcast')
        .query({ feedURL })
        .expect(200);

      // Check for PodHaven links
      expect(response.text).to.include('podhaven://share?url=');
    });

    it('should format durations given in seconds as the episode page does', async function() {
      const feedPath = path.join(__dirname, 'fixtures', 'feed-with-second-durations.xml');
      const feedURL = 'file://' + feedPath;

      const response = await request(app)
        .get('/podhaven/podcast')
        .query({ feedURL })
        .expect(200);

      expect(response.text).to.include('Duration: 47:55');
      expect(response.text).to.include('Duration: 1:02:05');
      expect(response.text).to.not.include('Duration: 2875');
      expect(response.text).to.not.include('Duration: 3725');
    });

    it('should drop leading zeros from HH:MM:SS durations as the episode page does', async function() {
      const feedPath = path.join(__dirname, 'fixtures', 'sample-valid-feed.xml');
      const feedURL = 'file://' + feedPath;

      const response = await request(app)
        .get('/podhaven/podcast')
        .query({ feedURL })
        .expect(200);

      expect(response.text).to.include('Duration: 30:59');
      expect(response.text).to.include('Duration: 1:00:50');
      expect(response.text).to.not.include('Duration: 00:30:59');
    });
  });

  describe('404 Handler', function() {
    it('should return 404 for non-existent routes', async function() {
      const response = await request(app)
        .get('/non-existent-page')
        .expect(404);

      expect(response.text).to.include('Page Not Found');
    });
  });
});
