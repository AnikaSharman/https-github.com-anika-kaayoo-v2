import { ReactNode } from "react";

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface SolutionProps {
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string | string[];
}

export interface PartnerType {
  title: string;
  description: string;
  icon: ReactNode;
}