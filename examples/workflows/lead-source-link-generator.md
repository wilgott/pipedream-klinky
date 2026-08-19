# Lead Source Link Generator

1. Trigger: HTTP webhook, Google Sheets new row, or form submission
2. Action: **Klinky → Create Link**
   - Name: campaign or lead name from trigger
   - Destination URL: landing page URL
   - Leave Variants JSON empty to create a single-destination link
3. Downstream: write `slug` / short URL back to Sheets or notify Slack
