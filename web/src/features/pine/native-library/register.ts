// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { registerNativeFunction } from '../compiler/native.ts';
import { FUSION_FIELDS } from '../../terminal/lib/smc-fusion/settings.ts';
import { nativeSmc } from './smc.ts';

// This static allowlist is part of the application, never supplied by a document.
// Pine values enter pure calculations; no broker, storage or network object is exposed.
registerNativeFunction(
  'zonetrading.smc',
  FUSION_FIELDS.map((field) => field.key),
  (values, context) => nativeSmc(values, context),
);
