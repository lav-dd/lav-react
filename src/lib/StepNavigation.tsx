import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export type StepState =
  "done" | "completed-1" | "completed-2" | "editing" | "error" | "skipped" | "reached";

export interface Step {
  heading: string;
  description?: string;
  /** 書かなければcurrentから決まる。前のステップはdone、今のステップはreached */
  state?: StepState;
  href?: string;
}

const icons = {
  editing:
    "M5.8 20c-.5 0-1-.2-1.3-.5-.3-.4-.5-.8-.5-1.3V5.6c0-.5.2-.9.5-1.3.4-.3.8-.5 1.3-.5h8L12 5.6H5.8v12.6h12.6V12l1.8-1.8v8c0 .5-.2 1-.5 1.3-.4.3-.8.5-1.3.5H5.8Zm3.6-5.4v-3.8l8.3-8.3a1.8 1.8 0 0 1 2.5 0l1.3 1.3.4.6a1.7 1.7 0 0 1 0 1.3c-.1.3-.2.5-.4.6l-8.3 8.3H9.4Zm1.8-1.8h1.3l5.2-5.2L17 7l-.7-.7-5.2 5.2v1.3Z",
  error:
    "M1 21 12 2l11 19H1Zm3.5-2h15L12 6 4.5 19Zm7.5-1c.3 0 .5-.1.7-.3.2-.2.3-.4.3-.7a1 1 0 0 0-.3-.7 1 1 0 0 0-.7-.3 1 1 0 0 0-.7.3 1 1 0 0 0-.3.7c0 .3.1.5.3.7.2.2.4.3.7.3Zm-1-3h2v-5h-2v5Z",
};

const labels: Record<StepState, string> = {
  done: "済み",
  "completed-1": "完了",
  "completed-2": "完了",
  editing: "編集中",
  error: "エラー",
  skipped: "スキップされました",
  reached: "",
};

function StepMark({ state }: { state: StepState }) {
  const hasIcon = state === "editing" || state === "error";
  return (
    <>
      {(state === "done" || state === "completed-1" || state === "completed-2") && (
        <span className="dads-step-navigation__state-icon">
          <svg
            className="dads-step-navigation__state-check"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="12" />
            {state !== "done" && (
              <circle
                className="dads-step-navigation__check-ring"
                cx="12"
                cy="12"
                r="10.25"
                strokeWidth="1.5"
              />
            )}
            <path d="M10 17.5 19.8 8l-1.5-1.5-8.1 8-4.1-4L4.5 12l5.6 5.5Z" />
          </svg>
        </span>
      )}
      {hasIcon && (
        <span className="dads-step-navigation__state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d={icons[state]} />
          </svg>
        </span>
      )}
      {labels[state] && (
        <span className={hasIcon ? "dads-step-navigation__state-label" : "dads-u-visually-hidden"}>
          {labels[state]}
        </span>
      )}
    </>
  );
}

export interface StepNavigationProps extends Omit<ComponentProps<"nav">, "children" | "ref"> {
  steps: readonly Step[];
  /** 今のステップの番号。1から数える */
  current?: number;
  orientation?: "horizontal" | "vertical";
  size?: "normal" | "small";
}

export function StepNavigation({
  steps,
  current,
  orientation = "horizontal",
  size = "normal",
  className,
  ...rest
}: StepNavigationProps) {
  const Root = steps.some((step) => step.href !== undefined) ? "nav" : "div";
  const stateOf = (step: Step, number: number): StepState | undefined => {
    if (step.state || current === undefined || number > current) return step.state;
    return number === current ? "reached" : "done";
  };

  return (
    <Root
      {...rest}
      className={cx("dads-step-navigation", className)}
      data-orientation={orientation}
      data-size={size}
    >
      {current !== undefined && (
        <p className="dads-u-visually-hidden">
          全{steps.length}ステップ中、{current}ステップ目
        </p>
      )}
      <ul>
        {steps.map((step, i) => {
          const state = stateOf(step, i + 1);
          const header = {
            className: "dads-step-navigation__header",
            children: (
              <>
                <span className="dads-u-visually-hidden">ステップ</span>
                <span className="dads-step-navigation__number">
                  {i + 1}
                  {state && <StepMark state={state} />}
                </span>
                <span className="dads-step-navigation__title">{step.heading}</span>
              </>
            ),
          };
          return (
            <li
              key={i}
              className="dads-step-navigation__step"
              data-state={state}
              aria-current={i + 1 === current ? "true" : undefined}
              data-first={i === 0 ? "" : undefined}
              data-last={i === steps.length - 1 ? "" : undefined}
            >
              {step.href === undefined ? (
                <span {...header} />
              ) : (
                <Anchor {...header} href={step.href} />
              )}
              {step.description && (
                <p className="dads-step-navigation__description">{step.description}</p>
              )}
            </li>
          );
        })}
      </ul>
    </Root>
  );
}
