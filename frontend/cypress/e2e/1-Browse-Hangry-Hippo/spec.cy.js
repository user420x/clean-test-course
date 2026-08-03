/// <reference types="cypress" />
/* eslint-env cypress */

describe("Hits Home Page", () => {
	beforeEach(() => {
		cy.visit("https://hangryhippo.quantic.host/");
	});

	it("displays the Welcome message", () => {
		cy.get("h1").should(
			"have.text",
			"Welcome to Hangry Hippo! Hungry? Let's get started!",
		);
	});

	it("shows the Menu items", () => {
		cy.get("[data-testid=category-item]")
			.should("be.visible")
			.and("contain", "Appeteasers");

		cy.get("[data-testid=category-item]")
			.should("be.visible")
			.and("contain", "Handhelds");
	});
});

describe("Hits Order Page", () => {
	beforeEach(() => {
		cy.visit("https://hangryhippo.quantic.host/order");
	});

	it("shows Your Order title", () => {
		cy.get("h3").should("have.text", "Your Order");
	});
});

describe("Selects handhelds", () => {
	beforeEach(() => {
		cy.visit("https://hangryhippo.quantic.host/");
	});

	it("shows handheld menu items", () => {
		cy.contains("Handhelds").click();

		cy.contains("Cheese Burger").should("be.visible");
		cy.contains("Fajita Tacos").should("be.visible");
	});
});

describe("Selects Appeteasers", () => {
	beforeEach(() => {
		cy.visit("https://hangryhippo.quantic.host/");
	});

	it("shows only Appeteaser menu items", () => {
		cy.contains("Appeteasers").click();

		cy.contains("Tater Tots").should("be.visible");
		cy.contains("Buffalo Wings").should("be.visible");
		cy.contains("Cheese Burger").should("not.exist");
		cy.contains("Fajita Tacos").should("not.exist");
	});
});
