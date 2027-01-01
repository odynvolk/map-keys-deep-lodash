const packageJson = require("../package.json");
const packageLock = require("../package-lock.json");

describe("package metadata", () => {
  it("should declare Lodash as a peer and development dependency", () => {
    expect(packageJson.version).to.equal("3.0.0");
    expect(packageJson.dependencies ?? {}).to.not.have.property("lodash");
    expect(packageJson.peerDependencies.lodash).to.equal(">=4.17.21 <=4.18.1");
    expect(packageJson.devDependencies.lodash).to.equal(">=4.17.21 <=4.18.1");
  });

  it("should keep the lockfile metadata in sync", () => {
    const root = packageLock.packages[""];

    expect(packageLock.version).to.equal(packageJson.version);
    expect(root.version).to.equal(packageJson.version);
    expect(root.dependencies ?? {}).to.not.have.property("lodash");
    expect(root.peerDependencies.lodash).to.equal(">=4.17.21 <=4.18.1");
    expect(root.devDependencies.lodash).to.equal(">=4.17.21 <=4.18.1");
  });
});
