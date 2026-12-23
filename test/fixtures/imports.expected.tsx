/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "./style.css";

import css from "main.css";

import axios from "axios";
import lodash from "lodash";
import next from "next";
import nextLink from "next/link";
import React from "react";
import RN from "react-native";
import rea from "react-native-reanimated";
import { z } from "zod";

import rhf from "react-hook-form";

import mapsRn from "maps-react-native";
import rnSvg from "react-native-svg";

import path from "node:path";
import fs from "fs";

import scoped from "@scope/pkg";
import tanstack from "@tanstack/react-query";
import alpha from "alpha";
import Bravo from "bravo";
import clsx from "clsx";

import alias from "@/classes";
import aliasDeep from "@/classes/Flow";

import sibA from "./a/b";
import sib from "./sib";

import up2 from "../../deep";
import up from "../up";

import idx from ".";

import type { ReactNode } from "react";
import type { P } from "@/types";
import type { Z } from "./z.type";

export default [
  React,
  lodash,
  css,
  axios,
  z,
  next,
  nextLink,
  RN,
  rea,
  rhf,
  mapsRn,
  rnSvg,
  clsx,
  fs,
  path,
  tanstack,
  scoped,
  alias,
  aliasDeep,
  sib,
  sibA,
  up,
  up2,
  idx,
  Bravo,
  alpha,
];
export type A = [ReactNode, Z, P];
