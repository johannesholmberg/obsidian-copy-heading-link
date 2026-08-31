// standard-version bumpFiles updater for versions.json, Obsidian's map of plugin
// version -> minimum app version. versions.json isn't a version source itself (it
// holds many versions at once), so readVersion always returns null and only
// writeVersion does anything: it adds an entry for the new release using
// manifest.json's current minAppVersion, leaving every prior entry untouched.
const path = require("path");

module.exports.readVersion = function readVersion() {
  return null;
};

module.exports.writeVersion = function writeVersion(contents, version) {
  const versions = JSON.parse(contents);
  const manifest = JSON.parse(
    require("fs").readFileSync(path.join(__dirname, "..", "manifest.json"), "utf8")
  );
  versions[version] = manifest.minAppVersion;
  return JSON.stringify(versions, null, 2) + "\n";
};
