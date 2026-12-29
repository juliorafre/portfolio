"use client";

import { Component } from "react";
import ui from "@/modules/thermal-heatmap/thermal.module.css";

interface RouteProps {
  pathname: string;
}

interface Block {
  node: HTMLElement;
  rect: DOMRect;
}

const blocks = [
  "[data-rise=first]",
  "[data-rise=third]",
  "[data-mobile-block]",
  "#heatmap-settings",
  ".orchestration-element:not(section)",
  "section.orchestration-element > h2",
  "section.orchestration-element > ul > li",
  "[aria-labelledby=crafts-label] li > :is(a, div) > p",
  "article > nav",
  ".post-header > div > *",
  ".post-content > :is(p, h2, h3)",
].join(",");

function visibleBlocks(leaving: boolean) {
  const selector = leaving ? blocks : `${blocks},.post-content > :first-child`;
  const items: Block[] = [];
  for (const node of document.querySelectorAll<HTMLElement>(selector)) {
    if (node.closest("[inert]")) continue;
    const rect = node.getBoundingClientRect();
    if (
      !rect.width ||
      !rect.height ||
      rect.bottom <= 0 ||
      rect.top >= window.innerHeight ||
      rect.height > window.innerHeight ||
      (leaving &&
        (node.querySelector("video, iframe, canvas, script") ||
          (!node.hasAttribute("data-mobile-block") &&
            node.querySelector("svg filter")))) ||
      items.some((item) => item.node.contains(node))
    )
      continue;
    items.push({ node, rect });
    if (items.length === 6) break;
  }
  return items;
}

// Read geometry before the router changes the document or restores scroll.
// Keep only small visible blocks, never a second page or a running demo.
export default class MobilePageTransition extends Component<
  RouteProps,
  Record<string, never>,
  Block[] | null
> {
  private cleanup?: () => void;

  componentDidMount() {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: no-preference) and ((pointer: coarse) or (hover: none) or (width < 1024px))",
      ).matches
    ) {
      this.animate([]);
    }
  }

  getSnapshotBeforeUpdate(previous: RouteProps): Block[] | null {
    if (
      previous.pathname === this.props.pathname ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    )
      return null;

    return visibleBlocks(true);
  }

  componentDidUpdate(
    _previous: RouteProps,
    _state: Record<string, never>,
    items: Block[] | null,
  ) {
    if (items) this.animate(items);
  }

  private animate(items: Block[]) {
    this.cleanup?.();
    const entering = visibleBlocks(false);
    const layer = document.createElement("div");
    layer.inert = true;
    layer.className = "mobile-exit";
    if (items.some(({ node }) => node.hasAttribute("data-rise"))) {
      layer.classList.add(ui.chrome);
      layer.style.background = "transparent";
    }
    for (const { node, rect } of items) {
      // Never move a node still owned by the active route.
      if (node.isConnected) continue;
      Object.assign(node.style, {
        position: "absolute",
        margin: "0",
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        animationDelay: `${layer.childElementCount * 12}ms`,
      });
      layer.append(node);
    }
    if (layer.childElementCount) document.body.append(layer);
    const delay = layer.childElementCount ? 120 : 0;
    for (const [index, { node }] of entering.entries()) {
      node.style.setProperty(
        "--rise-delay",
        `${delay + Math.min(index, 4) * 38}ms`,
      );
      node.setAttribute("data-enter", "");
    }
    const clearEntry = () => {
      for (const { node } of entering) {
        node.removeAttribute("data-enter");
        node.style.removeProperty("--rise-delay");
      }
    };
    const entryTimeout = window.setTimeout(() => {
      clearEntry();
      this.cleanup = undefined;
    }, 700);
    const removeLayer = () => {
      layer.remove();
      layer.replaceChildren();
    };
    const timeout = window.setTimeout(removeLayer, 300);
    this.cleanup = () => {
      window.clearTimeout(timeout);
      window.clearTimeout(entryTimeout);
      clearEntry();
      removeLayer();
    };
  }

  componentWillUnmount() {
    this.cleanup?.();
  }

  render() {
    return null;
  }
}
