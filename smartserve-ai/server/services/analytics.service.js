const {
  QuickSightClient,
  GenerateEmbedUrlForRegisteredUserCommand,
} = require('@aws-sdk/client-quicksight');

class AnalyticsService {
  constructor() {
    this.quicksightClient = new QuickSightClient({ region: process.env.AWS_REGION });
  }

  async generateDashboardEmbedUrl(awsAccountId, dashboardId, userId) {
    try {
      const command = new GenerateEmbedUrlForRegisteredUserCommand({
        AwsAccountId: awsAccountId,
        ExperienceConfiguration: {
          Dashboard: {
            InitialDashboardId: dashboardId,
          },
        },
        UserArn: `arn:aws:quicksight:${process.env.AWS_REGION}:${awsAccountId}:user/${userId}`,
        AllowedDomains: [process.env.ALLOWED_DOMAIN],
        SessionLifetimeInMinutes: 600,
      });

      const response = await this.quicksightClient.send(command);
      return {
        url: response.EmbedUrl,
        expiresAt: response.ExpiresAt,
      };
    } catch (error) {
      console.error('Error generating QuickSight embed URL:', error);
      throw error;
    }
  }

  async getCustomerMetrics() {
    // Implement customer metrics retrieval
    // This could include:
    // - Total conversations
    // - Average sentiment score
    // - Response time metrics
    // - Customer satisfaction ratings
    return {
      totalConversations: 0,
      averageSentiment: 0,
      averageResponseTime: 0,
      satisfactionRate: 0,
    };
  }
}

module.exports = new AnalyticsService();