# Ruby 3.2 / 4.0 Compatibility Patch
# The github-pages gem locks Liquid to 4.0.3, which calls `Object#tainted?`.
# Since Ruby 3.2 removed this method, we define it here to avoid NoMethodError.

class Object
  def tainted?
    false
  end
  def untrusted?
    false
  end
  def taint
    self
  end
  def untaint
    self
  end
  def trust
    self
  end
  def untrust
    self
  end
end
