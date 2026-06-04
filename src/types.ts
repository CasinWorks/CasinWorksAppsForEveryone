/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AppItem {
  id: string;
  name: string;
  category: string;
  status: "LIVE" | "COMING SOON";
  description: string;
  url?: string;
  role?: string;
  releaseDate?: string;
  technologies?: string[];
}

export interface DesignColor {
  name: string;
  slug: string;
  hex: string;
  role: string;
}

export interface DesignTypo {
  level: string;
  fontFamily: string;
  size: string;
  weight: string;
  useCase: string;
}
