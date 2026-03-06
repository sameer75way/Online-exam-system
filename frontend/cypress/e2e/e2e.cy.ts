describe('Full Stack Assessment E2E Flow', () => {
  it('Should successfully execute React-Hook-Form and trigger rejection Toast', () => {
    cy.visit('/login');
    
    // Type credentials mimicking user behaviors
    cy.get('input[name="email"]').type('fakeadmin@test.com');
    cy.get('input[name="password"]').type('password123');
    
    // Submit properly
    cy.contains('button', 'Login').click();
    
    // Expect the Toaster notification to fire rejecting our bogus User
    cy.contains('Login failed', { timeout: 10000 }).should('exist');
  });

  it('Should prevent access to strictly protected Admin pathways', () => {
    // Navigate directly without authentication
    cy.visit('/admin');
    
    // Should get redirected to login due to AdminRoute -> ProtectedRoute -> Auth lack
    cy.url().should('include', '/login');
  });
});
