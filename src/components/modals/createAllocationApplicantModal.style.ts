import styled from "styled-components";

export const ModalContainer = styled.div`
top: 50%;
left: 50%;
width: 600px;
padding: 32px;
display: flex;
max-height: 80vh;
position: absolute;
border-radius: 8px;
flex-direction: column;
background-color: #fff;
transform: translate(-50%, -50%);
box-shadow: 0px 3px 24px rgba(0, 0, 0, 0.2);
`;

export const ModalContent = styled.div`
  flex-grow: 1;
  width: 100%;
  display: flex;
  overflow-y: auto;
  flex-direction: column;
`;
