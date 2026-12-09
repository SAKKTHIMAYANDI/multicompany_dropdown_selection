/** @odoo-module **/

import {
    CompanySelector,
    SwitchCompanyMenu,
} from "@web/webclient/switch_company_menu/switch_company_menu";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { user } from "@web/core/user";

const getCompany = (cid) =>
    user.allowedCompaniesWithAncestors.find((c) => c.id === cid);

// Natural, accent/case-insensitive order: "Branch 2" comes before "Branch 10".
const byName = (a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true });

patch(CompanySelector.prototype, {
    /**
     * Tri-state "select all" on the given companies:
     *  - everything selected      -> deselect them all
     *  - none / only some         -> select them all
     * Companies the user is not allowed to access (they are only listed as
     * disabled ancestors in the hierarchy) are never selected.
     */
    selectAll(companyIds) {
        const ids = companyIds.filter((id) => this._isCompanyAllowed(id));
        const allSelected =
            ids.length > 0 && ids.every((id) => this.selectedCompaniesIds.includes(id));
        if (allSelected) {
            for (let i = this.selectedCompaniesIds.length - 1; i >= 0; i--) {
                if (ids.includes(this.selectedCompaniesIds[i])) {
                    this.selectedCompaniesIds.splice(i, 1);
                }
            }
        } else {
            for (const id of ids) {
                if (!this.selectedCompaniesIds.includes(id)) {
                    this.selectedCompaniesIds.push(id);
                }
            }
        }
    },
});

patch(SwitchCompanyMenu.prototype, {
    // Always show the search bar (native only shows it when > 9 companies)
    get hasLotsOfCompanies() {
        return true;
    },

    // Same as native, but sorted alphabetically at every level
    computeVisibleCompanies() {
        const companies = [];

        const addCompany = (company, level = 0) => {
            if (this.matchSearch(company.name)) {
                companies.push({ company, level });
            }
            if (company.child_ids) {
                company.child_ids
                    .map(getCompany)
                    .filter(Boolean)
                    .sort(byName)
                    .forEach((child) => addCompany(child, level + 1));
            }
        };

        user.allowedCompaniesWithAncestors
            .filter((c) => !c.parent_id)
            .sort(byName)
            .forEach((c) => addCompany(c));

        return companies;
    },

    // ---- Select all / Deselect all (only on companies the user can access) ----

    get selectableCompanies() {
        return this.visibleCompanies.filter((entry) =>
            this.companySelector._isCompanyAllowed(entry.company.id)
        );
    },

    get hasSelectedCompanies() {
        return this.selectableCompanies.some((entry) =>
            this.companySelector.isCompanySelected(entry.company.id)
        );
    },

    get allSelectableSelected() {
        const selectable = this.selectableCompanies;
        return (
            selectable.length > 0 &&
            selectable.every((entry) => this.companySelector.isCompanySelected(entry.company.id))
        );
    },

    get selectAllClass() {
        return this.allSelectableSelected ? "btn-link text-primary" : "btn-link text-secondary";
    },

    get selectAllIcon() {
        if (this.allSelectableSelected) {
            return "fa-check-square text-primary";
        }
        return this.hasSelectedCompanies ? "fa-minus-square-o" : "fa-square-o";
    },

    get selectAllLabel() {
        return this.allSelectableSelected ? _t("Deselect all") : _t("Select all");
    },

    get selectAllAriaChecked() {
        if (this.allSelectableSelected) {
            return "true";
        }
        return this.hasSelectedCompanies ? "mixed" : "false";
    },

    get selectedCompaniesCount() {
        return this.companySelector.selectedCompaniesIds.length;
    },

    get totalCompaniesCount() {
        return user.allowedCompanies.length;
    },

    selectAll() {
        this.companySelector.selectAll(this.selectableCompanies.map((e) => e.company.id));
    },

    // Never confirm an empty selection (the native fallback would silently
    // switch to another company).
    confirm() {
        if (!this.companySelector.selectedCompaniesIds.length) {
            return;
        }
        return super.confirm(...arguments);
    },
});
