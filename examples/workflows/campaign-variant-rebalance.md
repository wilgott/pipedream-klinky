# Campaign Variant Rebalance

1. Trigger: Schedule or manual run
2. Action: **Klinky → Update Variants**
   - Link ID: campaign link UUID
   - Variants JSON:
     ```json
     [
       {"label":"control","destination_url":"https://example.com/control","weight":30},
       {"label":"variant_b","destination_url":"https://example.com/new-offer","weight":70}
     ]
     ```
3. Downstream: log the update in Airtable or post summary to Slack
