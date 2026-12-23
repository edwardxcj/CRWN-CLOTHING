import styled from "styled-components";

export const FormInputLabel = styled.label`
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 400;
  letter-spacing: 0.025em;
`;

export const Input = styled.input`
  display: block;
  width: 100%;
  min-height: 46px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 0;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-size: 1rem;

  &:focus {
    border-color: var(--accent-ink);
    outline: 1px solid var(--accent-ink);
    outline-offset: 0;
  }

  &[aria-invalid="true"] {
    border-color: var(--error);
  }
`;

export const Group = styled.div`
  display: grid;
  gap: 6px;
`;
