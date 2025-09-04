import { Input } from "antd";

export default function B2ss22() {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Input size="large" placeholder="Input cỡ lớn"></Input>
        <Input placeholder="Input cỡ trung bình"></Input>
        <Input size="small" placeholder="Input cỡ bé"></Input>
      </div>
    </>
  );
}
