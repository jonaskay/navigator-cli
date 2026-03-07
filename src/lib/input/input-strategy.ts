export default interface InputStrategy {
  inputs(): AsyncGenerator<string>
}
