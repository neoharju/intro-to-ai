// How each formation thinks (formations.js): which signals of light it sends along its edges, when, and what a
// signal sets off when it arrives. Signals are what makes the network look alive; each formation's are the
// process its subject describes:
//
//   field      wandering thoughts: a signal hops from node to node, and may go on from where it arrives
//   tree       search: walks from the root down random branches (never into the pruned ones), and now and then
//              the principal variation, in amber, from the root to its leaf
//   bayes      evidence: observed values report to their feature, features to the class node, which brightens
//              (belief updated); now and then the prior too
//   dag        causes and effects: a cause fires, and its effects fire in turn, down the graph
//   mlp        forward passes: the inputs fire along their strongest weights, each unit fires once when reached
//   attention  the heads in turn: a key sends its value along an arc to the query that attends to it
//   flock      no signals: a ripple of light spreads through the birds, from one of them (hero-view.js)
//   align      corrections: signals run along the threads from the learned structure to the intended one
//
// A choreography gets `act` from its view: act.signal(edge, reverse, strength) sends a signal along one of the
// formation's edges (from its first node to its second, or back), if that edge is shown; act.glow(node, amount)
// lights a node; act.random() is a random number. `rate` is 1 in the header and less in the course map. Nothing
// here allocates once the choreography is made: it runs inside the frame loop.
export function createBehavior(formation, act, rate) {
  const { edges, meta } = formation;
  let next = 0;
  let later = 0;
  const every = (now, ms) => now + ms / rate * (0.55 + 0.9 * act.random());
  const pick = list => list[Math.floor(act.random() * list.length)];
  const end = (edge, reverse) => (reverse ? edges[edge].a : edges[edge].b);

  // A random step of `list` (adjacency of formations.js) other than along `edge` and not to a node in `skip`; null
  // if there is none.
  function stepFrom(list, edge, skip) {
    let count = 0;

    for (let k = 0; k < list.length; k++) {
      if (list[k].edge !== edge && !(skip && skip.has(list[k].to))) {
        count += 1;
      }
    }

    let chosen = Math.floor(act.random() * count);

    for (let k = 0; k < list.length; k++) {
      if (list[k].edge !== edge && !(skip && skip.has(list[k].to)) && chosen-- === 0) {
        return list[k];
      }
    }

    return null;
  }

  // Signals along every step of `list`, each with probability `chance`.
  function fire(list, strength, chance) {
    for (let k = 0; k < list.length; k++) {
      if (chance >= 1 || act.random() < chance) {
        act.signal(list[k].edge, false, strength);
      }
    }
  }

  switch (formation.kind) {
    case 'field':
      return {
        update(now) {
          if (now >= next) {
            next = every(now, 420);

            const step = stepFrom(pick(meta.out), -1, null);

            if (step) {
              act.signal(step.edge, step.reverse, 0.9);
            }
          }
        },
        arrive(edge, reverse) {
          const node = end(edge, reverse);
          const step = act.random() < 0.55 ? stepFrom(meta.out[node], edge, null) : null;

          act.glow(node, 0.55);

          if (step) {
            act.signal(step.edge, step.reverse, 0.85);
          }
        },
      };

    case 'tree': {
      const onLine = new Set(meta.pv);

      return {
        update(now) {
          if (now >= next) {
            next = every(now, 2300);
            act.signal(stepFrom(meta.out[0], -1, meta.pruned).edge, false, 0.75);
          }

          if (now >= later) {
            later = every(now, 3800);
            act.signal(meta.pv[0], false, 1.35);
          }
        },
        arrive(edge) {
          const node = edges[edge].b;

          act.glow(node, onLine.has(edge) ? 1 : 0.6);

          if (onLine.has(edge)) {
            const following = meta.pv[meta.pv.indexOf(edge) + 1];

            if (following !== undefined) {
              act.signal(following, false, 1.35);
            }

            return;
          }

          const step = stepFrom(meta.out[node], -1, meta.pruned);

          if (step) {
            act.signal(step.edge, false, 0.75);

            const other = act.random() < 0.3 ? stepFrom(meta.out[node], step.edge, meta.pruned) : null;

            if (other) {
              act.signal(other.edge, false, 0.6);
            }
          }
        },
      };
    }

    case 'bayes': {
      const leaves = new Map(meta.leaves.map(leaf => [leaf.edge, leaf]));
      const spokes = new Set(meta.spokes);

      return {
        update(now) {
          if (now >= next) {
            next = every(now, 380);
            act.signal(pick(meta.leaves).edge, true, 0.75);
          }

          if (now >= later) {
            later = every(now, 4200);
            act.signal(meta.priorEdge, false, 1.1);
          }
        },
        arrive(edge) {
          const leaf = leaves.get(edge);

          if (leaf) {
            act.glow(leaf.feature, 0.5);
            act.signal(leaf.spoke, true, 0.95);
          } else if (spokes.has(edge) || edge === meta.priorEdge) {
            act.glow(meta.hub, 0.8);
          }
        },
      };
    }

    case 'dag':
      return {
        update(now) {
          if (now >= next) {
            next = every(now, 2300);

            const root = pick(meta.roots);

            act.glow(root, 0.8);
            fire(meta.out[root], 1, 1);
          }
        },
        arrive(edge) {
          const node = edges[edge].b;

          act.glow(node, 0.85);

          if (act.random() < 0.85) {
            fire(meta.out[node], 0.9, 0.75);
          }
        },
      };

    case 'mlp': {
      const fired = new Int32Array(formation.radius.length);
      let pass = 0;

      return {
        update(now) {
          if (now >= next) {
            next = every(now, 2600);
            pass += 1;

            for (let k = 0; k < meta.inputs.length; k++) {
              act.glow(meta.inputs[k], 0.7);
              fire(meta.out[meta.inputs[k]], 0.9, 1);
            }
          }
        },
        arrive(edge) {
          const node = edges[edge].b;

          act.glow(node, 0.9);

          if (fired[node] !== pass) {
            fired[node] = pass;
            fire(meta.out[node], 0.9, 1);
          }
        },
      };
    }

    case 'attention': {
      let head = 0;

      return {
        update(now) {
          if (now >= next) {
            next = every(now, 560);
            head = (head + 1) % meta.arcs.length;
            act.signal(pick(meta.arcs[head]).edge, false, 1);
          }
        },
        arrive(edge) {
          act.glow(edges[edge].b, 0.85);
        },
      };
    }

    case 'align':
      return {
        update(now) {
          if (now >= next) {
            next = every(now, 950);
            act.signal(pick(meta.threads), false, 0.8);
          }

          if (now >= later) {
            later = every(now, 1500);
            act.signal(30 + Math.floor(act.random() * 30), act.random() < 0.5, 0.6);
          }
        },
        arrive(edge, reverse) {
          act.glow(end(edge, reverse), 0.5);
        },
      };

    default:
      return { update() {}, arrive() {} };
  }
}
