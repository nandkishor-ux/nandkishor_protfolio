export default function SplitText({ children, as: Tag = "h1", className = "", staggerDelay, baseDelay, ...props }) {
  return <Tag className={className} {...props}>{children}</Tag>;
}
