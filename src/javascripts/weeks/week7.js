// Interactive figures of Week 7.
import { definePageScript } from '../page';
import { mountAll } from '../viz/lib';
import aiAct from '../viz/aiact';
import boltzmann from '../viz/boltzmann';
import collapse from '../viz/collapse';
import refusal from '../viz/refusal';
import specgaming from '../viz/specgaming';

// Set up now, and again whenever the reader comes back to Week 7 (router.js).
definePageScript('week7', () => mountAll({ specgaming, 'ai-act': aiAct, collapse, boltzmann, refusal }));
