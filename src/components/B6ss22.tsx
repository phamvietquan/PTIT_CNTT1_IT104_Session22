import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export default function B6ss22() {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        <Spin indicator={<LoadingOutlined style={{ color: "blue" }} spin />} size="large" />
        <Spin indicator={<LoadingOutlined style={{ color: "grey" }} spin />} size="large" />
        <Spin indicator={<LoadingOutlined style={{ color: "green" }} spin />} size="large" />
      </div>
    </>
  );
}
