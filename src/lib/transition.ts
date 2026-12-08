import { flushSync } from "react-dom";

type Options = {
  /** Exécuté une fois le nouvel affichage en place. */
  after?: () => void;
  /** Exécuté à la fin de l'animation. */
  cleanup?: () => void;
};

/** Applique une mise à jour React dans une View Transition quand le navigateur et l'utilisateur le permettent. */
export function transition(update: () => void, { after, cleanup }: Options = {}) {
  const apply = () => {
    flushSync(update);
    after?.();
  };
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    cleanup?.();
    return;
  }
  const vt = document.startViewTransition(apply);
  // Une transition interrompue rejette « ready » : la mise à jour est tout de même appliquée.
  vt.ready.catch(() => {});
  vt.finished.finally(() => cleanup?.());
}
