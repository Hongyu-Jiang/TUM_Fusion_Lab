/**
 * @license
 * Cesium - https://github.com/CesiumGS/cesium
 * Version 1.121.2
 *
 * Copyright 2011-2022 Cesium Contributors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Columbus View (Pat. Pend.)
 *
 * Portions licensed separately.
 * See https://github.com/CesiumGS/cesium/blob/main/LICENSE.md for full licensing details.
 */

import {
  CylinderGeometry_default
} from "./chunk-L5GODJAR.js";
import "./chunk-O72GZTSE.js";
import "./chunk-GBT7MJ6X.js";
import "./chunk-JBSKHTNX.js";
import "./chunk-C4WPMOKT.js";
import "./chunk-X7IQYYHF.js";
import "./chunk-JXVLNVXC.js";
import "./chunk-KHZNBFOH.js";
import "./chunk-6SQMLVGV.js";
import "./chunk-XIUSRWL6.js";
import "./chunk-FFLMY4TE.js";
import "./chunk-WGDFYAGC.js";
import "./chunk-3HQMMUPU.js";
import "./chunk-LLAF3CPH.js";
import "./chunk-U5HSOKPQ.js";
import "./chunk-P6TRGU3S.js";
import {
  defined_default
} from "./chunk-YCDZX5LS.js";

// packages/engine/Source/Workers/createCylinderGeometry.js
function createCylinderGeometry(cylinderGeometry, offset) {
  if (defined_default(offset)) {
    cylinderGeometry = CylinderGeometry_default.unpack(cylinderGeometry, offset);
  }
  return CylinderGeometry_default.createGeometry(cylinderGeometry);
}
var createCylinderGeometry_default = createCylinderGeometry;
export {
  createCylinderGeometry_default as default
};
