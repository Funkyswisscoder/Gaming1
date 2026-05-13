import { style } from '@vanilla-extract/css';
import { vars } from 'design-system';

export const root = style({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
});

export const header = style({
  background: vars.color.text.primary,
  color: vars.color.text.inverse,
  padding: `${vars.spacing.lg} ${vars.spacing['2xl']}`,
  position: 'sticky',
  top: 0,
  zIndex: 10,
  boxShadow: vars.shadow.md,
});

export const headerTitle = style({
  color: vars.color.text.inverse,
  margin: 0,
});

export const headerTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.spacing.lg,
  marginBottom: vars.spacing.lg,
});

export const headerBottom = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.spacing.lg,
});

export const matchTabs = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.spacing.sm,
});

const matchTabBase = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
  minHeight: '2.5rem',
  maxWidth: '100%',
  padding: `${vars.spacing.sm} ${vars.spacing.md}`,
  border: `1px solid ${vars.color.text.secondary}`,
  borderRadius: vars.borderRadius.md,
  background: 'transparent',
  color: vars.color.background.light,
  font: 'inherit',
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.semibold,
  lineHeight: vars.lineHeight.normal,
  cursor: 'pointer',
  transition: 'background 120ms ease, border-color 120ms ease, color 120ms ease',
  selectors: {
    '&:hover': {
      borderColor: vars.color.text.inverse,
      background: 'rgba(255, 255, 255, 0.08)',
      color: vars.color.text.inverse,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.text.inverse}`,
      outlineOffset: '2px',
    },
  },
});

export const matchTab = style([matchTabBase]);

export const activeMatchTab = style([
  matchTabBase,
  {
    borderColor: vars.color.text.inverse,
    background: vars.color.background.surface,
    color: vars.color.text.primary,
  },
]);

export const liveDot = style({
  flex: '0 0 auto',
  width: '0.55rem',
  height: '0.55rem',
  borderRadius: '999px',
  background: vars.color.semantic.success,
  boxShadow: `0 0 0 2px color-mix(in srgb, ${vars.color.semantic.success} 24%, transparent)`,
});

export const feedControlButton = style({
  flex: '0 0 auto',
  minWidth: '5rem',
  minHeight: '2.5rem',
  padding: `${vars.spacing.sm} ${vars.spacing.lg}`,
  border: `1px solid ${vars.color.text.inverse}`,
  borderRadius: vars.borderRadius.md,
  background: vars.color.background.surface,
  color: vars.color.text.primary,
  font: 'inherit',
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.bold,
  cursor: 'pointer',
  transition: 'background 120ms ease, color 120ms ease',
  selectors: {
    '&:hover': {
      background: vars.color.background.light,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.text.inverse}`,
      outlineOffset: '2px',
    },
  },
});

export const main = style({
  flex: 1,
  padding: vars.spacing['2xl'],
});
