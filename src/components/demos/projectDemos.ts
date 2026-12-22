import { lazy } from "react";
import type { ComponentType, LazyExoticComponent } from "react";

/**
 * Project id → interactive demo. Each demo is its own chunk, loaded when a visitor opens
 * that project. A project without an entry simply shows its written case study.
 */
export const projectDemos: Record<string, LazyExoticComponent<ComponentType> | undefined> = {
    ampere: lazy(function loadAmpere() {
        return import("./AmpereDemo.tsx");
    }),
    "config-driven-frontend-platform": lazy(function loadConfigDriven() {
        return import("./ConfigDrivenDemo.tsx");
    }),
    "reporting-engine": lazy(function loadReportBuilder() {
        return import("./ReportBuilderDemo.tsx");
    }),
    "help-desk": lazy(function loadHelpDesk() {
        return import("./HelpDeskDemo.tsx");
    }),
    "storefront-builder": lazy(function loadStorefrontBuilder() {
        return import("./StorefrontBuilderDemo.tsx");
    }),
    "data-pipeline-and-dataset-platform": lazy(function loadPipelineConsole() {
        return import("./PipelineConsoleDemo.tsx");
    }),
    "frontend-performance-and-data-loading": lazy(function loadDataLoading() {
        return import("./DataLoadingDemo.tsx");
    }),
    "frontend-observability": lazy(function loadObservability() {
        return import("./ObservabilityDemo.tsx");
    }),
};
