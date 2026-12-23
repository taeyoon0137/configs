/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "./style.css";

import type { ReactNode } from "react";
import type { Z } from "./z.type";
import type { P } from "@/types";
import idx from ".";
import up2 from "../../deep";
import up from "../up";
import sib from "./sib";
import sibA from "./a/b";
import aliasDeep from "@/classes/Flow";
import alias from "@/classes";
import scoped from "@scope/pkg";
import tanstack from "@tanstack/react-query";
import path from "node:path";
import fs from "fs";
import clsx from "clsx";
import rnSvg from "react-native-svg";
import mapsRn from "maps-react-native";
import rhf from "react-hook-form";
import rea from "react-native-reanimated";
import RN from "react-native";
import nextLink from "next/link";
import next from "next";
import { z } from "zod";
import axios from "axios";
import React from "react";
import css from "main.css";
import lodash from "lodash";
import Bravo from "bravo";
import alpha from "alpha";

export default [React, lodash, css, axios, z, next, nextLink, RN, rea, rhf, mapsRn, rnSvg, clsx, fs, path, tanstack, scoped, alias, aliasDeep, sib, sibA, up, up2, idx, Bravo, alpha];
export type A = [ReactNode, Z, P];
